/**
 * The maths behind the Home dashboard: levels and the weekly plan.
 *
 * Levels reward real progress through a route (whole phases done), not
 * time spent in the app. The weekly plan replaces a daily streak: busy
 * people can catch up on any day of the week without losing anything.
 *
 * Dates are YYYY-MM-DD strings, as progress stores them.
 */
import { lessonHref } from "./route-math";
import type { PackData, RouteOutline } from "./types";

export const LEVELS = [
  { name: "Explorer", about: "You've started your route." },
  { name: "Builder", about: "You've finished your first phase." },
  { name: "Launcher", about: "You're past the halfway point." },
  { name: "Operator", about: "You've finished every phase." },
] as const;

export type RouteLevel = {
  /** 0-based index in LEVELS. */
  level: number;
  name: string;
  about: string;
  phasesDone: number;
  phases: number;
  /** What unlocks the next level, or null at the top. */
  next: { name: string; phasesNeeded: number; phaseTitle: string } | null;
};

export function routeLevel(
  route: RouteOutline,
  done: Record<string, unknown>,
): RouteLevel {
  const phases = route.phases.length;
  const isDone = route.phases.map(
    (p) => p.lessons.length > 0 && p.lessons.every((l) => done[l.slug]),
  );
  const phasesDone = isDone.filter(Boolean).length;
  // Phases done needed for each level.
  const need = [0, 1, Math.max(2, Math.ceil(phases / 2)), phases];
  let level = 0;
  for (let i = 0; i < need.length; i++) if (phasesDone >= need[i]) level = i;
  const firstOpen = isDone.findIndex((d) => !d);
  const next =
    level < LEVELS.length - 1
      ? {
          name: LEVELS[level + 1].name,
          phasesNeeded: Math.max(1, need[level + 1] - phasesDone),
          phaseTitle: firstOpen >= 0 ? route.phases[firstOpen].title : "",
        }
      : null;
  return {
    level,
    name: LEVELS[level].name,
    about: LEVELS[level].about,
    phasesDone,
    phases,
    next,
  };
}

/** Adds days to a YYYY-MM-DD date. */
export function addDays(day: string, n: number) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** The Monday of the week a date falls in. */
export function weekStart(day: string) {
  const dow = (new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7;
  return addDays(day, -dow);
}

export type WeekDay = {
  date: string;
  /** One letter: M T W T F S S. */
  label: string;
  lessons: number;
  today: boolean;
  future: boolean;
};

export type WeekStats = {
  goal: number;
  count: number;
  met: boolean;
  /** Lessons finished last week, for a gentle comparison. */
  lastWeek: number;
  days: WeekDay[];
  /** Days left this week, today included. */
  daysLeft: number;
};

export function weekStats(
  done: Record<string, string>,
  today: string,
  goal: number,
): WeekStats {
  const start = weekStart(today);
  const prev = addDays(start, -7);
  const perDay = new Map<string, number>();
  for (const day of Object.values(done))
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(start, i);
    return {
      date,
      label: "MTWTFSS"[i],
      lessons: perDay.get(date) ?? 0,
      today: date === today,
      future: date > today,
    };
  });
  const count = days.reduce((t, d) => t + d.lessons, 0);
  let lastWeek = 0;
  for (let i = 0; i < 7; i++) lastWeek += perDay.get(addDays(prev, i)) ?? 0;
  return {
    goal,
    count,
    met: count >= goal,
    lastWeek,
    days,
    daysLeft: days.filter((d) => d.date >= today).length,
  };
}

/** One short, kind line about the week. Never guilt. */
export function weekMessage(w: WeekStats) {
  if (w.met)
    return w.count > w.goal
      ? `Goal done, plus ${w.count - w.goal} extra. Nice work.`
      : "Weekly goal done. Anything more is a bonus.";
  const left = w.goal - w.count;
  const lessons = `${left} lesson${left === 1 ? "" : "s"}`;
  if (w.count === 0)
    return w.daysLeft === 7
      ? `New week. Your goal: ${lessons}.`
      : `${lessons} to go, ${w.daysLeft} day${w.daysLeft === 1 ? "" : "s"} left. Short ones count too.`;
  return `${lessons} to go, ${w.daysLeft} day${w.daysLeft === 1 ? "" : "s"} left.`;
}

export type NextReward = {
  kind: "pack" | "badge";
  /** The badge's id, to draw its medal. */
  id?: string;
  /** The pack's or the badge's name. */
  title: string;
  /** What's left to do, in plain words. */
  left: string;
  href: string;
};

/**
 * The reward closest to the learner on a route: its starter pack while it's
 * locked, otherwise the badge for the phase they're in.
 */
export function nextReward(
  route: RouteOutline,
  packs: PackData[],
  done: Record<string, unknown>,
  built: Record<string, unknown>,
): NextReward | null {
  const lessons = route.phases.flatMap((p) => p.lessons);
  const pack = packs.find(
    (p) =>
      p.route === route.slug &&
      !built[p.unlockedBy.slug] &&
      lessons.some((l) => l.slug === p.unlockedBy.slug),
  );
  if (pack)
    return {
      kind: "pack",
      title: pack.title,
      left: `Do the action in “${pack.unlockedBy.title}” to unlock it.`,
      href: lessonHref(route.slug, pack.unlockedBy.slug),
    };
  // Same numbering as the route's badges: phases with lessons only.
  const phases = route.phases.filter((p) => p.lessons.length > 0);
  const at = phases.findIndex((p) => !p.lessons.every((l) => done[l.slug]));
  if (at < 0) return null;
  const phase = phases[at];
  const left = phase.lessons.filter((l) => !done[l.slug]);
  return {
    kind: "badge",
    id: `${route.slug}:phase-${at + 1}`,
    title: phase.title,
    left: `${left.length} lesson${left.length === 1 ? "" : "s"} left to earn this badge.`,
    href: lessonHref(route.slug, left[0].slug),
  };
}

export type LevelBar = {
  level: RouteLevel;
  /** Lessons done in the route, and how many it has. */
  done: number;
  total: number;
  /** Where each level starts on the bar, 0 to 100 (Explorer is 0). */
  marks: { name: string; at: number }[];
  /** Lessons still to do to reach the next level, or null at the top. */
  toNext: number | null;
  /** Share of the way from this level to the next, 0 to 100. */
  toNextPercent: number;
};

/**
 * The route as one "XP bar": lessons fill it, and each level sits where
 * its phases end. No points needed, just real lessons done.
 */
export function levelBar(
  route: RouteOutline,
  done: Record<string, unknown>,
): LevelBar {
  const level = routeLevel(route, done);
  const phases = route.phases;
  const total = phases.reduce((n, p) => n + p.lessons.length, 0);
  const doneCount = phases
    .flatMap((p) => p.lessons)
    .filter((l) => done[l.slug]).length;
  const need = [0, 1, Math.max(2, Math.ceil(phases.length / 2)), phases.length];
  const lessonsTo = (n: number) =>
    phases.slice(0, n).reduce((s, p) => s + p.lessons.length, 0);
  const marks = LEVELS.map((l, i) => ({
    name: l.name,
    at: total ? Math.round((100 * lessonsTo(need[i])) / total) : 0,
  }));
  const nextNeed =
    level.level < LEVELS.length - 1 ? need[level.level + 1] : null;
  // Phases are done in any order, so count what's left in the first phases.
  const toNext =
    nextNeed === null
      ? null
      : Math.max(
          1,
          phases
            .slice(0, nextNeed)
            .flatMap((p) => p.lessons)
            .filter((l) => !done[l.slug]).length,
        );
  const segment =
    nextNeed === null ? 0 : lessonsTo(nextNeed) - lessonsTo(need[level.level]);
  const toNextPercent =
    toNext === null || !segment
      ? 100
      : Math.max(
          0,
          Math.min(100, Math.round((100 * (segment - toNext)) / segment)),
        );
  return { level, done: doneCount, total, marks, toNext, toNextPercent };
}
