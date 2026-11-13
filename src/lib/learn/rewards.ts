/**
 * XP, the weekly streak and badges.
 *
 * Everything here is worked out from what the learner actually did
 * (lessons finished, actions confirmed, quick checks answered, phases
 * completed), never from time in the app or taps. Opening the app earns
 * nothing. That keeps the numbers honest and matches our north star:
 * meaningful learning sessions.
 *
 * Pure maths, no React: tested in rewards.test.ts.
 */
import { addDays, weekStart } from "./dashboard";
import type { RouteOutline } from "./types";

export const XP = {
  lesson: 10,
  action: 15,
  checkFirstTry: 5,
  checkLater: 2,
  phase: 50,
  quest: 20,
} as const;

export type RewardInput = {
  /** Lesson slug → day finished (YYYY-MM-DD). */
  done: Record<string, string>;
  /** Lesson slug → actions the learner confirmed (with the day, if known). */
  built: Record<string, { day?: string } | unknown>;
  /** "<lesson>#<step>" → XP earned on that quick check. */
  checks: Record<string, number>;
  /** "<lesson>#<step>" → day the quick check was answered right. */
  checkDays?: Record<string, string>;
};

export type XpBreakdown = {
  total: number;
  lessons: number;
  actions: number;
  checks: number;
  phases: number;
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

export function xpBreakdown(
  input: RewardInput,
  routes: RouteOutline[],
): XpBreakdown {
  const lessons = Object.keys(input.done).length * XP.lesson;
  const actions = Object.keys(input.built).length * XP.action;
  const checks = Object.values(input.checks).reduce((t, n) => t + n, 0);
  const phases = phasesDone(routes, input.done) * XP.phase;
  const quests = questsCompleted(input) * XP.quest;
  return {
    total: lessons + actions + checks + phases + quests,
    lessons,
    actions,
    checks,
    phases,
    quests,
  };
}

/** XP for one lesson's finish, as the finish screen shows it. */
export function lessonXp(opts: {
  firstTime: boolean;
  action: boolean;
  checks: number;
  endsPhase: boolean;
}) {
  if (!opts.firstTime) return 0;
  return (
    XP.lesson +
    (opts.action ? XP.action : 0) +
    opts.checks +
    (opts.endsPhase ? XP.phase : 0)
  );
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
};

/** Badges for real milestones, in the order a learner usually earns them. */
export function badges(
  input: RewardInput,
  routes: RouteOutline[],
  setup: RouteOutline | null,
  streak: Streak,
  everMetGoal: boolean,
): Badge[] {
  const lessons = Object.keys(input.done).length;
  const setupSlugs = setup
    ? setup.phases.flatMap((p) => p.lessons.map((l) => l.slug))
    : [];
  const firstTry = Object.values(input.checks).filter(
    (n) => n >= XP.checkFirstTry,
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
      how: "Finish the short setup: money, time and rules.",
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
      how: "Confirm your first real action in a lesson.",
      earned: Object.keys(input.built).length >= 1,
    },
    {
      id: "sharp",
      title: "Sharp",
      how: "Get 5 quick checks right on the first try.",
      earned: firstTry >= 5,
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
      title: "Ten down",
      how: "Finish 10 lessons.",
      earned: lessons >= 10,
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
