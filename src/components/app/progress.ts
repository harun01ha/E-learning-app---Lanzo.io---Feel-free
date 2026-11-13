"use client";

import { JOURNEY_KEY } from "./journey";
import { readJson, removeKeys, useStored, writeJson } from "./local-store";

/**
 * The learner's progress, kept on this device for now. Saving it to the
 * learner's account comes with sign-in.
 */
export const PROGRESS_KEY = "obapp:progress:v1";
const WORK_PREFIX = "obapp:work:";

export type LastLesson = {
  route: string;
  routeName: string;
  lesson: string;
  title: string;
  step: number;
  steps: number;
  minutesLeft: number;
};

export type Progress = {
  /** Lesson slug → the day it was finished (YYYY-MM-DD). */
  done: Record<string, string>;
  last: LastLesson | null;
  /** Routes the learner has opened a lesson in → the day they last did. */
  routes: Record<string, string>;
  /**
   * Real-world actions the learner confirmed ("I've completed this
   * action"), by lesson. Never filled in just because a lesson was read.
   */
  built: Record<string, BuiltThing>;
  /**
   * Quick checks answered right: "<lesson>#<step>" → CHECK_SCORE value
   * (first try or later). Saved as "points" before the Builder record.
   */
  checks?: Record<string, number>;
  /** Day each quick check was answered right, for weekly quests. */
  checkDays?: Record<string, string>;
};

export type BuiltThing = {
  route: string;
  title: string;
  outcome: string;
  day: string;
};

const empty: Progress = { done: {}, last: null, routes: {}, built: {} };

export function useProgress() {
  return useStored<Progress>(PROGRESS_KEY, empty);
}

export function readProgress() {
  return readJson<Progress>(PROGRESS_KEY, empty);
}

export function markDone(lesson: string) {
  const p = readProgress();
  const day = new Date().toISOString().slice(0, 10);
  writeJson(PROGRESS_KEY, { ...p, done: { ...p.done, [lesson]: day } });
}

export function markNotDone(lesson: string) {
  const p = readProgress();
  const done = { ...p.done };
  delete done[lesson];
  writeJson(PROGRESS_KEY, { ...p, done });
}

export function setLast(last: LastLesson | null) {
  const p = readProgress();
  const routes = last
    ? { ...p.routes, [last.route]: new Date().toISOString().slice(0, 10) }
    : p.routes;
  writeJson(PROGRESS_KEY, { ...p, last, routes });
}

export function setBuilt(lesson: string, thing: BuiltThing | null) {
  const p = readProgress();
  const built = { ...p.built };
  if (thing) built[lesson] = thing;
  else delete built[lesson];
  writeJson(PROGRESS_KEY, { ...p, built });
}

/** Records a quick check the first time it is answered right. */
export function setCheckResult(key: string, score: number) {
  const p = readProgress();
  if (p.checks?.[key] !== undefined) return;
  const day = new Date().toISOString().slice(0, 10);
  writeJson(PROGRESS_KEY, {
    ...p,
    checks: { ...p.checks, [key]: score },
    checkDays: { ...p.checkDays, [key]: day },
  });
}

/** What the learner ticked and wrote in one lesson, by step number. */
export type LessonWork = {
  checked: Record<number, boolean[]>;
  notes: Record<number, string>;
  /** Actions confirmed as done, by step number. */
  actions: Record<number, boolean>;
  step: number;
  /** Furthest step reached, so earlier steps can be revisited. */
  maxStep: number;
  /** Knowledge checks: answers tapped, in order, by step number. */
  answers?: Record<number, number[]>;
};

const emptyWork: LessonWork = {
  checked: {},
  notes: {},
  actions: {},
  step: 0,
  maxStep: 0,
};

export function readWork(lesson: string) {
  return readJson<LessonWork>(WORK_PREFIX + lesson, emptyWork);
}

export function saveWork(lesson: string, work: LessonWork) {
  return writeJson(WORK_PREFIX + lesson, work);
}

export function resetAllProgress() {
  removeKeys(
    (k) => k === PROGRESS_KEY || k === JOURNEY_KEY || k.startsWith(WORK_PREFIX),
  );
}
