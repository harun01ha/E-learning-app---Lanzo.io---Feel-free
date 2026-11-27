import { lessonsOf } from "./route-math";
import type { Catalog, RouteNode } from "./types";

/** Website payments (Paddle), when they're switched on. */
export type WebOffer = {
  /** The founding plan, when it's set up in Paddle. */
  founding: {
    /** Can this member pick it now (spots left, or they reserved one)? */
    open: boolean;
    left: number;
    reserved: boolean;
  } | null;
};

/** What the paywall shows: real numbers from the published content. */
export type PaywallData = {
  routes: number;
  lessons: number;
  /** The route the learner is on, if known. */
  route: {
    slug: string;
    name: string;
    freeLessons: string[];
    lockedLessons: number;
    /** The first locked phases, to show what comes next. */
    nextPhases: string[];
  } | null;
  prices: { monthly: string | null; yearly: string | null };
};

export function paywallData(
  catalog: Catalog,
  route: RouteNode | null,
  env: Record<string, string | undefined> = {},
): PaywallData {
  // Lessons shared by several routes count once; the setup counts too.
  const unique = new Set(
    [...catalog.routes, ...(catalog.setup ? [catalog.setup] : [])].flatMap(
      (r) => lessonsOf(r).map((l) => l.slug),
    ),
  );
  const places = route ? lessonsOf(route) : [];
  return {
    routes: catalog.routes.length,
    lessons: unique.size,
    route: route && {
      slug: route.slug,
      name: route.name,
      freeLessons: places.filter((l) => l.phase.free).map((l) => l.slug),
      lockedLessons: places.filter((l) => !l.phase.free).length,
      nextPhases: route.phases
        .filter((p) => !p.free)
        .slice(0, 3)
        .map((p) => p.title),
    },
    prices: {
      monthly: env.PREMIUM_PRICE_MONTHLY || null,
      yearly: env.PREMIUM_PRICE_YEARLY || null,
    },
  };
}
