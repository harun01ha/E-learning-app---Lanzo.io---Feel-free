import { english, type T } from "@/lib/i18n/translate";

import type {
  LessonRef,
  PhaseNode,
  RouteCardData,
  RouteNode,
  RouteOutline,
} from "./types";

/**
 * The shared "Start here" phase (money plan, time plan, rules). Learners do
 * it once before their first route, so routes open with their own lessons.
 */
export const SETUP_SLUG = "start-here";

/** Every lesson of a route in reading order, with where it sits. */
export type LessonPlace = LessonRef & {
  /** 1-based position in the route. */
  n: number;
  phaseIndex: number;
  phase: PhaseNode;
  /** True for the last lesson of its phase (the milestone lesson). */
  endsPhase: boolean;
};

export function lessonsOf(route: RouteNode): LessonPlace[] {
  const out: LessonPlace[] = [];
  route.phases.forEach((phase, phaseIndex) => {
    const all = phase.modules.flatMap((m) => m.lessons);
    all.forEach((l, i) =>
      out.push({
        ...l,
        n: out.length + 1,
        phaseIndex,
        phase,
        endsPhase: i === all.length - 1,
      }),
    );
  });
  return out;
}

export function phaseLessons(phase: PhaseNode): LessonRef[] {
  return phase.modules.flatMap((m) => m.lessons);
}

export function totalMinutes(lessons: { minutes: number }[]) {
  return lessons.reduce((t, l) => t + l.minutes, 0);
}

/** "45 min" under an hour, otherwise hours rounded to a half: "12.5 h". */
export function formatDuration(minutes: number, t: T = english) {
  if (minutes < 60)
    return t("{n} min", { n: Math.max(1, Math.round(minutes)) });
  const h = Math.round(minutes / 30) / 2;
  return t("{n} h", { n: h });
}

export function outline(route: RouteNode): RouteOutline {
  return {
    slug: route.slug,
    name: route.name,
    phases: route.phases.map((p) => ({
      title: p.title,
      outcome: p.outcome,
      milestone: p.milestone,
      free: p.free,
      lessons: phaseLessons(p).map(({ slug, title, minutes }) => ({
        slug,
        title,
        minutes,
      })),
    })),
  };
}

/** All lesson slugs of an outline, in order. */
export function outlineSlugs(o: RouteOutline): string[] {
  return o.phases.flatMap((p) => p.lessons.map((l) => l.slug));
}

export function lessonHref(routeSlug: string, lessonSlug: string) {
  return `/learn/routes/${routeSlug}/${lessonSlug}`;
}

/**
 * The one lesson to do next: the first lesson in order that isn't done.
 * Null when the whole route is done.
 */
export function nextLessonSlug(
  lessons: string[],
  done: Record<string, unknown>,
): string | null {
  return lessons.find((s) => !done[s]) ?? null;
}

export function percentDone(lessons: string[], done: Record<string, unknown>) {
  if (!lessons.length) return 0;
  const n = lessons.filter((s) => done[s]).length;
  return Math.round((100 * n) / lessons.length);
}

/**
 * Where "start" goes for a route: the next setup lesson while setup isn't
 * finished, then the route's own next lesson.
 */
export function startHref(
  route: RouteOutline,
  setup: RouteOutline | null,
  done: Record<string, unknown>,
): string | null {
  const setupNext = setup ? nextLessonSlug(outlineSlugs(setup), done) : null;
  if (setup && setupNext) return lessonHref(setup.slug, setupNext);
  const next = nextLessonSlug(outlineSlugs(route), done);
  return next ? lessonHref(route.slug, next) : null;
}

export function cardData(route: RouteNode): RouteCardData {
  return {
    slug: route.slug,
    name: route.name,
    summary: route.summary,
    track: route.track,
    lessons: lessonsOf(route).length,
    freeLessons: route.phases
      .filter((p) => p.free)
      .reduce((t, p) => t + phaseLessons(p).length, 0),
  };
}

/** A route's start budget in words: "$50 to $300", "From $50"... */
export function budgetText(
  b: RouteNode["budget"],
  t: T = english,
): string | null {
  if (!b) return null;
  if (b.min != null && b.max != null)
    return t("${min} to ${max}", { min: b.min, max: b.max });
  if (b.min != null) return t("From ${min}", { min: b.min });
  return t("Up to ${max}", { max: b.max ?? 0 });
}

export type RouteIntroData = {
  slug: string;
  name: string;
  summary: string;
  /** What the business is, in a few short points. */
  intro: { title: string; text: string }[];
  /** Budget, time to a first result, how many lessons... */
  facts: string[];
  phases: {
    title: string;
    outcome: string;
    free: boolean;
    quickWin: boolean;
  }[];
};

/** What the route intro shows: the business, the path, the end goal. */
export function introData(
  route: RouteNode,
  t: T = english,
): RouteIntroData {
  const lessons = lessonsOf(route);
  const budget = budgetText(route.budget, t);
  return {
    slug: route.slug,
    name: route.name,
    summary: route.summary,
    intro: route.intro,
    facts: [
      t("{phases} phases · {lessons} lessons", {
        phases: route.phases.length,
        lessons: lessons.length,
      }),
      t("About {time} in all", {
        time: formatDuration(totalMinutes(lessons), t),
      }),
      budget && t("{budget} to start", { budget }),
      route.timeToFirstResult &&
        t("First result: {time}", { time: route.timeToFirstResult }),
    ].filter((f): f is string => Boolean(f)),
    phases: route.phases.map((p) => ({
      title: p.title,
      outcome: p.outcome,
      free: p.free,
      quickWin: p.modules.some((m) =>
        m.lessons.some((l) => l.slug.startsWith("quick-win-")),
      ),
    })),
  };
}
