"use client";

import {
  badges,
  builderRecord,
  phasesDone,
  routeMedals,
  weeklyQuests,
  weeklyStreak,
  weeksOnPlan,
} from "@/lib/learn/rewards";
import type { RouteOutline } from "@/lib/learn/types";
import { levelFor, xpTotal } from "@/lib/learn/xp";

import { useJourney } from "./journey";
import { useProgress } from "./progress";
import { localDay } from "@/lib/learn/local-day";
import { useT } from "./i18n";

/**
 * The Builder record, level, streak, quests, badges and route medals for
 * this learner, or null before storage loads.
 */
export function useRewards(routes: RouteOutline[], setup: RouteOutline | null) {
  const progress = useProgress();
  const journey = useJourney();
  const t = useT();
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
  const xp = xpTotal({
    lessons: record.lessons,
    actions: record.actions,
    checkPoints: Object.values(input.checks).reduce(
      (t, n) => t + (Number(n) || 0),
      0,
    ),
    phases: phasesDone(all, progress.done),
    weeks: weeksOnPlan(progress.done, goal),
  });
  return {
    record,
    xp,
    level: levelFor(xp.total),
    streak,
    badges: badges(input, routes, streak, t),
    routeMedals: routeMedals(routes, progress.routes, progress.done, t),
    goal,
    quests: weeklyQuests(input, today, t),
    built: progress.built,
  };
}
