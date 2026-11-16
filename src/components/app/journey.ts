"use client";

import type { QuizAnswers } from "@/lib/learn/quiz";

import { readJson, useStored, writeJson } from "./local-store";
import { localDay } from "@/lib/learn/local-day";
import { track } from "@/lib/analytics";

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
  /**
   * Where the learner heard about us, for the ads test. Missing = not
   * asked yet; null = skipped.
   */
  heardFrom?: string | null;
  /** Why the learner is building this, in their words (set with the plan). */
  why?: string | null;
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
  if (!Object.keys(j.answers).length) track("quiz_started");
  writeJson(JOURNEY_KEY, {
    ...j,
    answers: { ...j.answers, [question]: option },
  });
}

export function finishQuiz() {
  const j = readJourney();
  track("quiz_finished");
  writeJson(JOURNEY_KEY, {
    ...j,
    quizDone: localDay(),
  });
}

export function restartQuiz() {
  const j = readJourney();
  writeJson(JOURNEY_KEY, { ...j, answers: {}, quizDone: null });
}

export function chooseRoute(route: string) {
  if (readJourney().chosen !== route) track("route_chosen", { route });
  writeJson(JOURNEY_KEY, { ...readJourney(), chosen: route });
}

export function setWeeklyGoal(goal: number) {
  writeJson(JOURNEY_KEY, { ...readJourney(), weeklyGoal: goal });
}

export function setWhy(why: string | null) {
  track("plan_committed");
  writeJson(JOURNEY_KEY, { ...readJourney(), why });
}

export const HEARD_FROM = [
  "TikTok",
  "Instagram",
  "YouTube",
  "X",
  "Facebook",
  "Google",
  "A friend",
  "Other",
] as const;

export function setHeardFrom(source: string | null) {
  track("heard_from", { source });
  writeJson(JOURNEY_KEY, { ...readJourney(), heardFrom: source });
}
