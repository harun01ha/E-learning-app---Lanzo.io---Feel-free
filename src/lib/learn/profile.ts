/**
 * Personal numbers from the learner's own activity: a weekly goal that fits
 * their real pace, and a short "builder profile" in plain words. Everything
 * comes from progress on this device; nothing is guessed.
 */
import { addDays, weekStart } from "./dashboard";
import { CHECK_SCORE } from "./rewards";
import type { RouteOutline } from "./types";

/** The weekly goals a learner can pick. */
export const GOAL_OPTIONS = [2, 3, 5, 7] as const;

export type GoalSuggestion = {
  goal: number;
  /** Lessons a week over the last two full weeks. */
  average: number;
  direction: "up" | "down";
};

/**
 * After two full weeks of activity, a goal that matches the learner's pace:
 * up when they easily beat it both weeks, down when they missed it both
 * weeks. Null when the current goal already fits.
 */
export function suggestGoal(
  done: Record<string, string>,
  today: string,
  goal: number,
): GoalSuggestion | null {
  const days = Object.values(done).map((d) => d.slice(0, 10));
  if (!days.length) return null;
  const thisWeek = weekStart(today);
  const weeks = [addDays(thisWeek, -14), addDays(thisWeek, -7)];
  // Only with two full weeks of history behind this one.
  if ([...days].sort()[0] >= weeks[1]) return null;
  const counts = weeks.map(
    (w) => days.filter((d) => d >= w && d < addDays(w, 7)).length,
  );
  const average = (counts[0] + counts[1]) / 2;
  const fit =
    [...GOAL_OPTIONS].reverse().find((g) => g <= average) ?? GOAL_OPTIONS[0];
  if (fit > goal && counts.every((c) => c >= goal + 2))
    return { goal: fit, average, direction: "up" };
  if (fit < goal && counts.every((c) => c < goal))
    return { goal: fit, average, direction: "down" };
  return null;
}

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export type ProfileFact = { id: string; label: string; value: string };

/** A few plain facts about how this learner builds. Only real ones. */
export function builderProfile(input: {
  done: Record<string, string>;
  built: Record<string, unknown>;
  open: Record<string, unknown>;
  checks: Record<string, number>;
  routes: RouteOutline[];
  today: string;
}): ProfileFact[] {
  const facts: ProfileFact[] = [];
  const days = Object.values(input.done).map((d) => d.slice(0, 10));

  if (days.length >= 5) {
    const perWeekday = new Array(7).fill(0);
    for (const d of days)
      perWeekday[(new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7]++;
    const best = perWeekday.indexOf(Math.max(...perWeekday));
    facts.push({
      id: "day",
      label: "Your building day",
      value: `${WEEKDAYS[best]}s (${perWeekday[best]} of your ${days.length} lessons)`,
    });

    const first = [...days].sort()[0];
    const weeks = Math.max(
      1,
      Math.ceil(
        (Date.parse(`${input.today}T00:00:00Z`) -
          Date.parse(`${weekStart(first)}T00:00:00Z`)) /
          (7 * 86_400_000),
      ),
    );
    const pace = Math.round((days.length / weeks) * 10) / 10;
    facts.push({
      id: "pace",
      label: "Your pace",
      value: `About ${pace} lesson${pace === 1 ? "" : "s"} a week`,
    });
  }

  const actions = Object.keys(input.built).length;
  const waiting = Object.keys(input.open).filter((s) => !input.built[s]).length;
  if (actions + waiting > 0)
    facts.push({
      id: "actions",
      label: "Actions you did",
      value:
        waiting > 0
          ? `${actions} done, ${waiting} still to do`
          : `${actions} done, none waiting`,
    });

  const checks = Object.values(input.checks);
  if (checks.length >= 3) {
    const firstTry = checks.filter((s) => s >= CHECK_SCORE.firstTry).length;
    facts.push({
      id: "checks",
      label: "Quick checks right first time",
      value: `${Math.round((firstTry / checks.length) * 100)}% (${firstTry} of ${checks.length})`,
    });
  }

  const byRoute = input.routes
    .map((r) => ({
      r,
      n: r.phases.flatMap((p) => p.lessons).filter((l) => input.done[l.slug])
        .length,
    }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n);
  if (byRoute.length > 1)
    facts.push({
      id: "route",
      label: "Your strongest route",
      value: `${byRoute[0].r.name} (${byRoute[0].n} lessons)`,
    });

  return facts;
}

/** Lessons done in each route, to put the most active ones first. */
export function lessonsDoneIn(
  route: RouteOutline,
  done: Record<string, unknown>,
) {
  return route.phases.flatMap((p) => p.lessons).filter((l) => done[l.slug])
    .length;
}
