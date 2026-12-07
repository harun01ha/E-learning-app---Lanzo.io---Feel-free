"use client";

import {
  lessonTodoId,
  type TodoRecord,
  type TodoStep,
} from "@/lib/learn/todos";

import { JOURNEY_KEY } from "./journey";
import { readJson, removeKeys, useStored, writeJson } from "./local-store";
import { localDay } from "@/lib/learn/local-day";
import { track } from "@/lib/analytics";

/**
 * The learner's progress. Saved on this device first (fast, works offline);
 * ProgressSync copies it to the learner's account.
 */
export const PROGRESS_KEY = "obapp:progress:v1";
export const WORK_PREFIX = "obapp:work:";
/** When "Start over" was last used, so the learner's other phones follow. */
export const RESET_KEY = "obapp:reset";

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
  /**
   * Lessons finished while their real action is still to do, by lesson, so
   * Home can bring the action back. Removed once the action is confirmed.
   */
  open?: Record<string, OpenAction>;
  /** The to-do list: small steps, Today or Later, and own to-dos. */
  todos?: Record<string, TodoRecord>;
};

export type OpenAction = {
  route: string;
  /** The lesson's title. */
  title: string;
  /** The action itself (the task step's title). */
  action: string;
  outcome: string;
  /** Step number of the action in the lesson. */
  step: number;
  day: string;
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
  const day = localDay();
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
  const routes = last ? { ...p.routes, [last.route]: localDay() } : p.routes;
  writeJson(PROGRESS_KEY, { ...p, last, routes });
}

export function setBuilt(lesson: string, thing: BuiltThing | null) {
  const p = readProgress();
  const built = { ...p.built };
  const open = { ...p.open };
  if (thing) {
    built[lesson] = thing;
    delete open[lesson];
  } else delete built[lesson];
  writeJson(PROGRESS_KEY, { ...p, built, open });
}

/** Remembers a finished lesson whose action is still to do. */
export function setOpenAction(lesson: string, action: OpenAction) {
  const p = readProgress();
  if (p.built[lesson]) return;
  writeJson(PROGRESS_KEY, { ...p, open: { ...p.open, [lesson]: action } });
}

/** "Did it" from Home: confirms the action as if ticked in the lesson. */
export function confirmOpenAction(lesson: string) {
  const a = readProgress().open?.[lesson];
  if (!a) return;
  const work = readWork(lesson);
  saveWork(lesson, { ...work, actions: { ...work.actions, [a.step]: true } });
  setBuilt(lesson, {
    route: a.route,
    title: a.title,
    outcome: a.outcome,
    day: localDay(),
  });
}

const today = () => localDay();

/** Changes one to-do record, creating it if needed. */
export function updateTodo(id: string, change: Partial<TodoRecord>) {
  const p = readProgress();
  const before = p.todos?.[id] ?? { created: today(), updated: 0 };
  writeJson(PROGRESS_KEY, {
    ...p,
    todos: {
      ...p.todos,
      [id]: { ...before, ...change, updated: Date.now() },
    },
  });
}

/** Adds the learner's own to-do. */
export function addTodo(
  title: string,
  when: "today" | "later" = "today",
  lesson?: string,
) {
  track("todo_added", { when, inLesson: Boolean(lesson) });
  const id = `own:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  updateTodo(id, {
    title: title.trim(),
    when,
    done: null,
    created: today(),
    ...(lesson ? { lesson } : {}),
  });
  return id;
}

/** Ticks a to-do off, or back on. A lesson action counts as done too. */
export function setTodoDone(id: string, done: boolean) {
  if (id.startsWith("lesson:")) {
    const slug = id.slice("lesson:".length);
    updateTodo(id, {});
    if (done) confirmOpenAction(slug);
    return;
  }
  updateTodo(id, { done: done ? today() : null });
}

export function deleteTodo(id: string) {
  updateTodo(id, { deleted: true });
}

export function setTodoSteps(id: string, steps: TodoStep[]) {
  updateTodo(id, { steps });
}

export { lessonTodoId };

/** Records a quick check the first time it is answered right. */
export function setCheckResult(key: string, score: number) {
  const p = readProgress();
  if (p.checks?.[key] !== undefined) return;
  const day = localDay();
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

/**
 * The learner's own summary of a lesson ("My notes") is kept with the
 * lesson's other notes under this step number, so it stays private the same
 * way: on this device only, never sent to the account.
 */
export const SUMMARY_NOTE = -1;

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

/**
 * Starts over from zero: progress, quiz, lesson work, and the "seen" marks
 * for the welcome tour, route intros and Home tips, so everything shows
 * again like on the first visit. Settings (sounds, text size) stay.
 */
export function resetAllProgress() {
  track("start_over");
  removeKeys(
    (k) =>
      k === PROGRESS_KEY ||
      k === JOURNEY_KEY ||
      k.startsWith(WORK_PREFIX) ||
      FIRST_VISIT_KEYS.some((f) => k === f || k.startsWith(f + ":")) ||
      k.startsWith("obapp:intro:"),
  );
  writeJson(RESET_KEY, { at: Date.now() });
}

/** When this phone last learned of a "Start over" (0 = never). */
export function readResetAt() {
  return readJson<{ at: number }>(RESET_KEY, { at: 0 }).at;
}

/** Marks that hide first-visit screens once seen. */
const FIRST_VISIT_KEYS = [
  "obapp:tour",
  "obapp:seen",
  "obapp:goal-hint",
  "obapp:install-dismissed",
  "obapp:medals",
];
