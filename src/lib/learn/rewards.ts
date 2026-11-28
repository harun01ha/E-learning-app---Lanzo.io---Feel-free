/**
 * The Builder record, the weekly streak, quests and badges.
 *
 * Everything here counts what the learner actually did (lessons finished,
 * real actions confirmed, quick checks answered, phases completed), never
 * time in the app or taps. There are no points to grind: the record is a
 * plain count of real work, and milestones unlock useful packs.
 *
 * Pure maths, no React: tested in rewards.test.ts.
 */
import { addDays, weekStart } from "./dashboard";
import type { RouteOutline } from "./types";
import { english, plural, type T } from "@/lib/i18n/translate";

/**
 * What a quick check stores when answered right: a first-try answer is
 * kept apart from one that took another go (for the "Sharp" badge).
 */
export const CHECK_SCORE = { firstTry: 5, later: 2 } as const;

export type RewardInput = {
  /** Lesson slug → day finished (YYYY-MM-DD). */
  done: Record<string, string>;
  /** Lesson slug → actions the learner confirmed (with the day, if known). */
  built: Record<string, { day?: string } | unknown>;
  /** "<lesson>#<step>" → CHECK_SCORE value for that quick check. */
  checks: Record<string, number>;
  /** "<lesson>#<step>" → day the quick check was answered right. */
  checkDays?: Record<string, string>;
};

export type BuilderRecord = {
  lessons: number;
  /** Real-world actions confirmed (offer written, shop opened...). */
  actions: number;
  /** Quick checks answered right. */
  checks: number;
  /** Phases where every lesson is done. */
  milestones: number;
  /** Weekly quests completed, in every week so far. */
  quests: number;
};

/** Phases where every lesson is done, across the given routes (no repeats). */
export function phasesDone(
  routes: RouteOutline[],
  done: Record<string, unknown>,
): number {
  const seen = new Set<string>();
  for (const r of routes)
    for (const p of r.phases) {
      const key = p.lessons.map((l) => l.slug).join("|");
      if (
        p.lessons.length > 0 &&
        p.lessons.every((l) => done[l.slug]) &&
        !seen.has(key)
      )
        seen.add(key);
    }
  return seen.size;
}

/** The learner's record of real work. */
export function builderRecord(
  input: RewardInput,
  routes: RouteOutline[],
): BuilderRecord {
  return {
    lessons: Object.keys(input.done).length,
    actions: Object.keys(input.built).length,
    checks: Object.keys(input.checks).length,
    milestones: phasesDone(routes, input.done),
    quests: questsCompleted(input),
  };
}

export type Streak = {
  /** Weeks in a row with the weekly goal met (rest weeks don't add). */
  weeks: number;
  /** This week's goal is already met, so it counts in `weeks`. */
  thisWeekMet: boolean;
  /** A missed week inside the streak was forgiven. */
  restUsed: boolean;
  /** A rest week is available if this week is missed. */
  restAvailable: boolean;
};

/**
 * A weekly streak: weeks in a row where the learner met their weekly goal.
 * One missed week in any four is forgiven (a "rest week"), so a holiday or
 * an exam doesn't wipe out months of work. This week only counts once its
 * goal is met; until Sunday it can't break anything.
 */
export function weeklyStreak(
  done: Record<string, string>,
  today: string,
  goal: number,
): Streak {
  const perWeek = new Map<string, number>();
  for (const day of Object.values(done)) {
    const w = weekStart(day.slice(0, 10));
    perWeek.set(w, (perWeek.get(w) ?? 0) + 1);
  }
  const met = (w: string) => (perWeek.get(w) ?? 0) >= goal;
  const thisWeek = weekStart(today);
  const thisWeekMet = met(thisWeek);

  let weeks = thisWeekMet ? 1 : 0;
  let restUsed = false;
  let lastRest: number | null = null;
  // Walk back from last week. Stop at the first week before any progress.
  const first = [...perWeek.keys()].sort()[0];
  for (let i = 1; first && addDays(thisWeek, -7 * i) >= first; i++) {
    const w = addDays(thisWeek, -7 * i);
    if (met(w)) {
      weeks++;
      continue;
    }
    // One rest week per four weeks, only between two weeks that count.
    if (met(addDays(w, -7)) && (lastRest === null || i - lastRest >= 4)) {
      lastRest = i;
      restUsed = true;
      continue;
    }
    break;
  }
  return {
    weeks,
    thisWeekMet,
    restUsed,
    restAvailable: lastRest === null || lastRest >= 4,
  };
}

export type Badge = {
  id: string;
  title: string;
  /** How it's earned, in plain words. */
  how: string;
  earned: boolean;
  /** Badges with levels: 1 bronze, 2 silver, 3 gold, 0 not yet. */
  tier?: number;
  /** Badges with levels: what the next level needs, in plain words. */
  next?: string | null;
};

const TIER_NAMES = ["bronze", "silver", "gold"] as const;

/** A badge with three levels (bronze, silver, gold) at these counts. */
export function tiered(
  count: number,
  steps: [number, number, number],
  unit: string,
  t: T = english,
): Pick<Badge, "earned" | "tier" | "next"> {
  const tier = steps.filter((n) => count >= n).length;
  const need = steps[tier];
  return {
    earned: tier > 0,
    tier,
    next:
      need === undefined
        ? null
        : t(`{n} more ${unit} for ${TIER_NAMES[tier]}.`, { n: need - count }),
  };
}

/**
 * Badges for real effort, made hard on purpose (founder, 2026-11-25): in the
 * free part of a route only the Quick win badge can be earned. The others
 * need far more work than the free part holds (about 16 lessons, 15 actions,
 * 50 quick checks and 4 phases per route), so each one means something.
 */
export const BADGE_STEPS = {
  actions: [25, 75, 150],
  firstTry: [60, 150, 300],
  lessons: [25, 75, 150],
  phases: [6, 12, 20],
  streak: [6, 12, 26],
} as const satisfies Record<string, [number, number, number]>;

export function badges(
  input: RewardInput,
  routes: RouteOutline[],
  streak: Streak,
  t: T = english,
): Badge[] {
  const lessons = Object.keys(input.done).length;
  const firstTry = Object.values(input.checks).filter(
    (n) => n >= CHECK_SCORE.firstTry,
  ).length;
  const phases = phasesDone(routes, input.done);
  const steps = (k: keyof typeof BADGE_STEPS) =>
    [...BADGE_STEPS[k]] as [number, number, number];
  const tiers = (k: keyof typeof BADGE_STEPS) =>
    BADGE_STEPS[k].join(", ").replace(/, (\d+)$/, ` ${t("and")} $1`);
  return [
    {
      id: "quick-win",
      title: t("Quick win"),
      how: t("Finish the Quick win of a route."),
      earned: Object.keys(input.done).some((s) => s.startsWith("quick-win-")),
    },
    {
      id: "first-action",
      title: t("Doer"),
      how: t("Real actions done: {n}.", { n: tiers("actions") }),
      ...tiered(
        Object.keys(input.built).length,
        steps("actions"),
        "actions",
        t,
      ),
    },
    {
      id: "ten-lessons",
      title: t("Learner"),
      how: t("Lessons finished: {n}.", { n: tiers("lessons") }),
      ...tiered(lessons, steps("lessons"), "lessons", t),
    },
    {
      id: "sharp",
      title: t("Sharp"),
      how: t("Quick checks right first try: {n}.", { n: tiers("firstTry") }),
      ...tiered(firstTry, steps("firstTry"), "first-try checks", t),
    },
    {
      id: "phase",
      title: t("Milestones"),
      how: t("Whole phases finished: {n}.", { n: tiers("phases") }),
      ...tiered(phases, steps("phases"), "phases", t),
    },
    {
      id: "streak-4",
      title: t("Steady"),
      how: t("Weeks in a row on plan: {n}.", { n: tiers("streak") }),
      ...tiered(streak.weeks, steps("streak"), "weeks on plan", t),
    },
  ];
}

/** Weeks so far where the weekly goal was met (in a row or not). */
export function weeksOnPlan(done: Record<string, string>, goal: number) {
  const perWeek = new Map<string, number>();
  for (const day of Object.values(done)) {
    const w = weekStart(day.slice(0, 10));
    perWeek.set(w, (perWeek.get(w) ?? 0) + 1);
  }
  return [...perWeek.values()].filter((n) => n >= Math.max(1, goal)).length;
}

/** Whether any week so far reached the goal. */
export function everMetGoal(done: Record<string, string>, goal: number) {
  return weeksOnPlan(done, goal) > 0;
}

export type Quest = {
  id: "lessons" | "action" | "checks";
  title: string;
  count: number;
  target: number;
  done: boolean;
};

const QUEST_TARGETS = { lessons: 2, action: 1, checks: 3 } as const;

/** Days of each kind of real work, for counting quests by week. */
function activityDays(input: RewardInput) {
  return {
    lessons: Object.values(input.done).map((d) => d.slice(0, 10)),
    action: Object.values(input.built).flatMap((b) => {
      const day = (b as { day?: unknown } | null)?.day;
      return typeof day === "string" ? [day.slice(0, 10)] : [];
    }),
    checks: Object.values(input.checkDays ?? {}).map((d) => d.slice(0, 10)),
  };
}

/**
 * Three small quests a week, each for real work: finish lessons, confirm a
 * real-world action, answer quick checks right. They reset every Monday.
 */
export function weeklyQuests(
  input: RewardInput,
  today: string,
  t: T = english,
): Quest[] {
  const week = weekStart(today);
  const days = activityDays(input);
  const inWeek = (list: string[]) =>
    list.filter((d) => weekStart(d) === week).length;
  const make = (id: Quest["id"], title: string): Quest => {
    const count = inWeek(days[id]);
    const target = QUEST_TARGETS[id];
    return {
      id,
      title,
      count: Math.min(count, target),
      target,
      done: count >= target,
    };
  };
  return [
    make("lessons", t("Finish {n} lessons", { n: QUEST_TARGETS.lessons })),
    make("action", t("Confirm 1 real action in a lesson")),
    make(
      "checks",
      t("Get {n} quick checks right", { n: QUEST_TARGETS.checks }),
    ),
  ];
}

/** Quests completed in every week so far. */
export function questsCompleted(input: RewardInput): number {
  const days = activityDays(input);
  let total = 0;
  for (const id of Object.keys(QUEST_TARGETS) as Quest["id"][]) {
    const perWeek = new Map<string, number>();
    for (const d of days[id]) {
      const w = weekStart(d);
      perWeek.set(w, (perWeek.get(w) ?? 0) + 1);
    }
    for (const n of perWeek.values()) if (n >= QUEST_TARGETS[id]) total++;
  }
  return total;
}

export type RouteMedal = { route: string; name: string; medal: Badge };

/**
 * One medal per route, in three levels (founder, 2026-11-25: one medal for
 * the whole free part, then harder ones): bronze for the free part, silver
 * for half the route's phases, gold for the whole route. Only for routes the
 * learner has started, with the route they've done the most lessons in first.
 */
export function routeMedals(
  routes: RouteOutline[],
  started: Record<string, unknown>,
  done: Record<string, unknown>,
  t: T = english,
): RouteMedal[] {
  const doneIn = (r: RouteOutline) =>
    r.phases.flatMap((p) => p.lessons).filter((l) => done[l.slug]).length;
  return routes
    .filter((r) => started[r.slug])
    .sort((a, b) => doneIn(b) - doneIn(a))
    .map((r) => {
      const phases = r.phases.filter((p) => p.lessons.length > 0);
      const finished = (p: (typeof phases)[number]) =>
        p.lessons.every((l) => done[l.slug]);
      const free = phases.filter((p) => p.free !== false);
      const freeDone = free.length > 0 && free.every(finished);
      const count = phases.filter(finished).length;
      const half = Math.max(free.length + 1, Math.ceil(phases.length / 2));
      const all = phases.length > 0 && count === phases.length;
      const tier = all ? 3 : freeDone && count >= half ? 2 : freeDone ? 1 : 0;
      const next =
        tier === 0
          ? t("Finish the free part of the route for bronze.")
          : tier === 1
            ? plural(
                t,
                half - count,
                "{n} more phase for silver.",
                "{n} more phases for silver.",
              )
            : tier === 2
              ? plural(
                  t,
                  phases.length - count,
                  "{n} more phase for gold.",
                  "{n} more phases for gold.",
                )
              : null;
      return {
        route: r.slug,
        name: r.name,
        medal: {
          id: `${r.slug}:medal`,
          title: r.name,
          how: t(
            "Bronze: the free part. Silver: half the route. Gold: all of it.",
          ),
          earned: tier > 0,
          tier,
          next,
        },
      };
    });
}
