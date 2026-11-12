"use client";

import type { QuizAnswers } from "@/lib/learn/quiz";

import { readJson, useStored, writeJson } from "./local-store";

/**
 * The learner's first steps: their quiz answers and the route they chose
 * (from the quiz or by opening a route). Kept on this device for now, like
 * progress.
 */
export const JOURNEY_KEY = "obapp:journey:v1";

export type Journey = {
  answers: QuizAnswers;
  /** Day the quiz was finished (YYYY-MM-DD), or null. */
  quizDone: string | null;
  /** The route the learner picked to start with. */
  chosen: string | null;
  /** Lessons per week the learner aims for. */
  weeklyGoal: number;
};

const empty: Journey = {
  answers: {},
  quizDone: null,
  chosen: null,
  weeklyGoal: 3,
};

export function useJourney() {
  return useStored<Journey>(JOURNEY_KEY, empty);
}

export function readJourney() {
  return readJson<Journey>(JOURNEY_KEY, empty);
}

export function saveAnswer(question: string, option: string) {
  const j = readJourney();
  writeJson(JOURNEY_KEY, {
    ...j,
    answers: { ...j.answers, [question]: option },
  });
}

export function finishQuiz() {
  const j = readJourney();
  writeJson(JOURNEY_KEY, {
    ...j,
    quizDone: new Date().toISOString().slice(0, 10),
  });
}

export function restartQuiz() {
  const j = readJourney();
  writeJson(JOURNEY_KEY, { ...j, answers: {}, quizDone: null });
}

export function chooseRoute(route: string) {
  writeJson(JOURNEY_KEY, { ...readJourney(), chosen: route });
}

export function setWeeklyGoal(goal: number) {
  writeJson(JOURNEY_KEY, { ...readJourney(), weeklyGoal: goal });
}
