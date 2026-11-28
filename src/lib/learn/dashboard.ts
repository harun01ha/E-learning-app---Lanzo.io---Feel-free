import { english, plural, type T } from "@/lib/i18n/translate";

/**
 * The maths behind the Home dashboard: the weekly plan and the next reward.
 * (Levels live in xp.ts.)
 *
 * The weekly plan replaces a daily streak: busy
 * people can catch up on any day of the week without losing anything.
 *
 * Dates are YYYY-MM-DD strings, as progress stores them.
 */
import { lessonHref } from "./route-math";
import type { PackData, RouteOutline } from "./types";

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
export function weekMessage(w: WeekStats, t: T = english) {
  if (w.met)
    return w.count > w.goal
      ? t("Goal done, plus {n} extra. Nice work.", { n: w.count - w.goal })
      : t("Weekly goal done. Anything more is a bonus.");
  const left = w.goal - w.count;
  const lessons = plural(t, left, "{n} lesson", "{n} lessons");
  const days = plural(t, w.daysLeft, "{n} day", "{n} days");
  if (w.count === 0)
    return w.daysLeft === 7
      ? t("New week. Your goal: {lessons}.", { lessons })
      : t("{lessons} to go, {days} left. Short ones count too.", {
          lessons,
          days,
        });
  return t("{lessons} to go, {days} left.", { lessons, days });
}

export type NextReward = {
  kind: "pack" | "milestone";
  /** The phase marker's id, to draw it. */
  id?: string;
  /** The pack's or the phase's name. */
  title: string;
  /** What's left to do, in plain words. */
  left: string;
  /** Lessons left to the milestone (milestones only). */
  lessonsLeft?: number;
  href: string;
};

/**
 * The reward closest to the learner on a route: its starter pack while it's
 * locked, otherwise the end of the phase they're in.
 */
export function nextReward(
  route: RouteOutline,
  packs: PackData[],
  done: Record<string, unknown>,
  built: Record<string, unknown>,
  t: T = english,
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
      left: t("Do the action in “{lesson}” to unlock it.", {
        lesson: pack.unlockedBy.title,
      }),
      href: lessonHref(route.slug, pack.unlockedBy.slug),
    };
  // Same numbering as the roadmap: phases with lessons only.
  const phases = route.phases.filter((p) => p.lessons.length > 0);
  const at = phases.findIndex((p) => !p.lessons.every((l) => done[l.slug]));
  if (at < 0) return null;
  const phase = phases[at];
  const left = phase.lessons.filter((l) => !done[l.slug]);
  return {
    kind: "milestone",
    id: `${route.slug}:phase-${at + 1}`,
    title: phase.title,
    left: plural(
      t,
      left.length,
      "{n} lesson left to finish this phase.",
      "{n} lessons left to finish this phase.",
    ),
    lessonsLeft: left.length,
    href: lessonHref(route.slug, left[0].slug),
  };
}
