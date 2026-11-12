"use client";

import {
  badges,
  everMetGoal,
  weeklyStreak,
  xpBreakdown,
} from "@/lib/learn/rewards";
import type { RouteOutline } from "@/lib/learn/types";

import { useJourney } from "./journey";
import { useProgress } from "./progress";

/** XP, streak and badges for this learner, or null before storage loads. */
export function useRewards(routes: RouteOutline[], setup: RouteOutline | null) {
  const progress = useProgress();
  const journey = useJourney();
  if (!progress || !journey) return null;
  const input = {
    done: progress.done,
    built: progress.built,
    checks: progress.checks ?? {},
  };
  const today = new Date().toISOString().slice(0, 10);
  const goal = journey.weeklyGoal;
  const all = setup ? [setup, ...routes] : routes;
  const streak = weeklyStreak(progress.done, today, goal);
  const xp = xpBreakdown(input, all);
  const list = badges(
    input,
    routes,
    setup,
    streak,
    everMetGoal(progress.done, goal),
  );
  return { xp, streak, badges: list, goal };
}
