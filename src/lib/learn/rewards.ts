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
): Pick<Badge, "earned" | "tier" | "next"> {
  const tier = steps.filter((n) => count >= n).length;
  const need = steps[tier];
  return {
    earned: tier > 0,
    tier,
    next:
      need === undefined
        ? null
        : `${need - count} more ${unit} for ${TIER_NAMES[tier]}.`,
  };
}

const PLAN_SLUGS = [
  "your-money-plan",
  "your-weekly-time-plan",
  "honest-business-rules",
];

/** Badges for real milestones, in the order a learner usually earns them. */
export function badges(
  input: RewardInput,
  routes: RouteOutline[],
  setup: RouteOutline | null,
  streak: Streak,
  everMetGoal: boolean,
): Badge[] {
  const lessons = Object.keys(input.done).length;
  // Since 2026-11-17 the money plan, time plan and rules are a phase inside
  // each route, not a separate setup; older saved content may still have it.
  const setupSlugs = setup
    ? setup.phases.flatMap((p) => p.lessons.map((l) => l.slug))
    : PLAN_SLUGS;
  const firstTry = Object.values(input.checks).filter(
    (n) => n >= CHECK_SCORE.firstTry,
  ).length;
  const phases = phasesDone(routes, input.done);
  const routeDone = routes.some((r) => {
    const all = r.phases.flatMap((p) => p.lessons);
    return all.length > 0 && all.every((l) => input.done[l.slug]);
  });
  return [
    {
      id: "first-lesson",
      title: "First step",
      how: "Finish your first lesson.",
      earned: lessons >= 1,
    },
    {
      id: "setup",
      title: "Ground rules set",
      how: "Finish your money plan, your time plan and the business rules.",
      earned: setupSlugs.length > 0 && setupSlugs.every((s) => input.done[s]),
    },
    {
      id: "quick-win",
      title: "Quick win",
      how: "Finish the Quick win lesson of any route.",
      earned: Object.keys(input.done).some((s) => s.startsWith("quick-win-")),
    },
    {
      id: "first-action",
      title: "Doer",
      how: "Confirm real actions: 1 for bronze, 10 silver, 30 gold.",
      ...tiered(Object.keys(input.built).length, [1, 10, 30], "actions"),
    },
    {
      id: "sharp",
      title: "Sharp",
      how: "Quick checks right first try: 5 bronze, 25 silver, 75 gold.",
      ...tiered(firstTry, [5, 25, 75], "first-try checks"),
    },
    {
      id: "week-goal",
      title: "On plan",
      how: "Meet your weekly goal once.",
      earned: everMetGoal,
    },
    {
      id: "phase",
      title: "Milestone",
      how: "Finish every lesson in a phase.",
      earned: phases >= 1,
    },
    {
      id: "ten-lessons",
      title: "Lessons done",
      how: "Finish lessons: 10 for bronze, 50 silver, 150 gold.",
      ...tiered(lessons, [10, 50, 150], "lessons"),
    },
    {
      id: "streak-4",
      title: "Steady",
      how: "Meet your weekly goal 4 weeks in a row.",
      earned: streak.weeks >= 4,
    },
    {
      id: "route-done",
      title: "Route complete",
      how: "Finish every lesson in a route.",
      earned: routeDone,
    },
  ];
}

/** Whether any week so far reached the goal. */
export function everMetGoal(done: Record<string, string>, goal: number) {
  const perWeek = new Map<string, number>();
  for (const day of Object.values(done)) {
    const w = weekStart(day.slice(0, 10));
    perWeek.set(w, (perWeek.get(w) ?? 0) + 1);
  }
  return [...perWeek.values()].some((n) => n >= goal);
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
export function weeklyQuests(input: RewardInput, today: string): Quest[] {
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
    make("lessons", `Finish ${QUEST_TARGETS.lessons} lessons`),
    make("action", "Confirm 1 real action in a lesson"),
    make("checks", `Get ${QUEST_TARGETS.checks} quick checks right`),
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

export type RouteBadges = { route: string; name: string; badges: Badge[] };

/**
 * Each route's own badges, made from its content so a new route brings its
 * own: one per phase (the Quick win phase counts as one) and one for the
 * whole route. Only for routes the learner has started, so the list stays
 * short, with the route they've done the most lessons in first.
 */
export function routeBadges(
  routes: RouteOutline[],
  started: Record<string, unknown>,
  done: Record<string, unknown>,
): RouteBadges[] {
  const doneIn = (r: RouteOutline) =>
    r.phases.flatMap((p) => p.lessons).filter((l) => done[l.slug]).length;
  return (
    routes
      .filter((r) => started[r.slug])
      // The route with the most lessons done first.
      .sort((a, b) => doneIn(b) - doneIn(a))
      .map((r) => {
        const finished = (lessons: { slug: string }[]) =>
          lessons.length > 0 && lessons.every((l) => done[l.slug]);
        const phases = r.phases.filter((p) => p.lessons.length > 0);
        return {
          route: r.slug,
          name: r.name,
          badges: [
            ...phases.map((p, i) => ({
              id: `${r.slug}:phase-${i + 1}`,
              title: p.title,
              how: `Finish phase ${i + 1}.`,
              earned: finished(p.lessons),
            })),
            {
              id: `${r.slug}:route`,
              title: "Route complete",
              how: "Finish every lesson in this route.",
              earned: finished(phases.flatMap((p) => p.lessons)),
            },
          ],
        };
      })
  );
}
