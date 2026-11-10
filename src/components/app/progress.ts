"use client";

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
};

const empty: Progress = { done: {}, last: null, routes: {} };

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

/** What the learner ticked and wrote in one lesson, by step number. */
export type LessonWork = {
  checked: Record<number, boolean[]>;
  notes: Record<number, string>;
  step: number;
};

const emptyWork: LessonWork = { checked: {}, notes: {}, step: 0 };

export function readWork(lesson: string) {
  return readJson<LessonWork>(WORK_PREFIX + lesson, emptyWork);
}

export function saveWork(lesson: string, work: LessonWork) {
  return writeJson(WORK_PREFIX + lesson, work);
}

export function resetAllProgress() {
  removeKeys((k) => k === PROGRESS_KEY || k.startsWith(WORK_PREFIX));
}
