import type { Journey } from "@/components/app/journey";
import type { LessonWork, Progress } from "@/components/app/progress";

import { mergeTodos } from "./todos";

/**
 * Everything about a learner's progress that is copied to their account.
 * Settings (sounds, shark, theme) stay per device. Notes stay on the phone
 * only: they are private, and the team can read what the server keeps.
 */
export type SyncData = {
  progress: Progress | null;
  journey: Journey | null;
  /** Lesson slug → what was ticked and answered in it (no notes). */
  work: Record<string, LessonWork>;
  /**
   * When the learner last chose "Start over from zero" (milliseconds since
   * 1970), on any phone. Anything a phone kept from before that is old.
   */
  resetAt?: number;
  /**
   * "Already seen" marks (welcome tour, route intros, medal pop-ups), stored
   * key → value as on the phone, so a new phone doesn't show them again.
   */
  seen?: Record<string, string>;
};

/** The "already seen" marks that follow the learner to a new phone. */
export const isSyncedSeenKey = (k: string) =>
  k === "obapp:tour" ||
  k === "obapp:medals" ||
  k === "obapp:goal-hint" ||
  (k.startsWith("obapp:intro:") && k.length <= 200);

export const emptySync: SyncData = { progress: null, journey: null, work: {} };

/** True when there is nothing worth keeping yet. */
export function isEmpty(data: SyncData) {
  return (
    !data.progress &&
    !data.journey &&
    !Object.keys(data.work).length &&
    !data.resetAt
  );
}

function laterDays(a: Record<string, string>, b: Record<string, string>) {
  const out = { ...b };
  for (const [k, day] of Object.entries(a))
    if (!out[k] || day > out[k]) out[k] = day;
  return out;
}

/**
 * Joins two copies of progress (this phone and the account) without losing
 * anything: a lesson finished, an action confirmed or a check answered on
 * either side counts. Where only one value can win, this phone wins.
 */
export function mergeProgress(
  local: Progress | null,
  remote: Progress | null,
): Progress | null {
  if (!local || !remote) return local ?? remote;
  const built = { ...remote.built, ...local.built };
  const open = { ...remote.open, ...local.open };
  for (const lesson of Object.keys(built)) delete open[lesson];
  return {
    done: { ...remote.done, ...local.done },
    last: local.last ?? remote.last,
    routes: laterDays(local.routes ?? {}, remote.routes ?? {}),
    built,
    checks: { ...remote.checks, ...local.checks },
    checkDays: { ...remote.checkDays, ...local.checkDays },
    open,
    todos: mergeTodos(local.todos, remote.todos),
  };
}

/** The quiz and route choice: a finished quiz beats an unfinished one. */
export function mergeJourney(
  local: Journey | null,
  remote: Journey | null,
): Journey | null {
  if (!local || !remote) return local ?? remote;
  const base = local.quizDone || !remote.quizDone ? local : remote;
  return {
    ...base,
    chosen: local.chosen ?? remote.chosen,
    heardFrom:
      local.heardFrom !== undefined ? local.heardFrom : remote.heardFrom,
    why: local.why ?? remote.why,
  };
}

/** One lesson's ticks and answers; notes always come from this phone. */
export function mergeWork(
  local: LessonWork | undefined,
  remote: LessonWork | undefined,
): LessonWork {
  if (!remote) return local!;
  if (!local) return { ...remote, notes: {} };
  const base = local.maxStep >= remote.maxStep ? local : remote;
  return {
    ...base,
    checked: { ...remote.checked, ...local.checked },
    actions: { ...remote.actions, ...local.actions },
    answers: { ...remote.answers, ...local.answers },
    notes: local.notes ?? {},
    maxStep: Math.max(local.maxStep, remote.maxStep),
  };
}

export function mergeSync(local: SyncData, remote: SyncData): SyncData {
  // "Start over" on one phone wins over everything kept from before it.
  const localReset = local.resetAt ?? 0;
  const remoteReset = remote.resetAt ?? 0;
  if (remoteReset > localReset) return withoutNotes(remote);
  if (localReset > remoteReset) return local;
  const work: Record<string, LessonWork> = {};
  for (const lesson of new Set([
    ...Object.keys(local.work),
    ...Object.keys(remote.work),
  ]))
    work[lesson] = mergeWork(local.work[lesson], remote.work[lesson]);
  const seen = { ...remote.seen, ...local.seen };
  return {
    progress: mergeProgress(local.progress, remote.progress),
    journey: mergeJourney(local.journey, remote.journey),
    work,
    ...(localReset ? { resetAt: localReset } : {}),
    ...(Object.keys(seen).length ? { seen } : {}),
  };
}

/** The copy sent to the account: the same, minus private notes. */
export function withoutNotes(data: SyncData): SyncData {
  const work: Record<string, LessonWork> = {};
  for (const [lesson, w] of Object.entries(data.work))
    work[lesson] = { ...w, notes: {} };
  return { ...data, work };
}

/** Numbers the team sees in admin for each learner. */
export function summarize(
  data: SyncData,
  known?: { lessons: Set<string>; routes: Set<string> },
) {
  // With the list of real lessons and routes, the admin columns only count
  // real ones, so a made-up upload can't inflate them.
  const real = (keys: string[]) =>
    known ? keys.filter((k) => known.lessons.has(k)) : keys;
  const chosen = data.journey?.chosen ?? null;
  return {
    route: chosen && (!known || known.routes.has(chosen)) ? chosen : null,
    lessonsDone: real(Object.keys(data.progress?.done ?? {})).length,
    actionsDone: real(Object.keys(data.progress?.built ?? {})).length,
    checksRight: real(
      Object.keys(data.progress?.checks ?? {}).map((k) => k.split("#")[0]),
    ).length,
  };
}
