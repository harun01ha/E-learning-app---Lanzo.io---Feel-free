"use client";

import {
  badges,
  everMetGoal,
  weeklyQuests,
  weeklyStreak,
  builderRecord,
  routeBadges,
} from "@/lib/learn/rewards";
import type { RouteOutline } from "@/lib/learn/types";

import { useJourney } from "./journey";
import { useProgress } from "./progress";
import { localDay } from "@/lib/learn/local-day";

/**
 * The Builder record, streak, quests and badges for this learner, or null
 * before storage loads.
 */
export function useRewards(routes: RouteOutline[], setup: RouteOutline | null) {
  const progress = useProgress();
  const journey = useJourney();
  if (!progress || !journey) return null;
  const input = {
    done: progress.done,
    built: progress.built,
    checks: progress.checks ?? {},
    checkDays: progress.checkDays ?? {},
  };
  const today = localDay();
  const goal = journey.weeklyGoal;
  const all = setup ? [setup, ...routes] : routes;
  const streak = weeklyStreak(progress.done, today, goal);
  const record = builderRecord(input, all);
  const list = badges(
    input,
    routes,
    setup,
    streak,
    everMetGoal(progress.done, goal),
  );
  const quests = weeklyQuests(input, today);
  const byRoute = routeBadges(routes, progress.routes, progress.done);
  return {
    record,
    streak,
    badges: list,
    routeBadges: byRoute,
    goal,
    quests,
    built: progress.built,
  };
}
