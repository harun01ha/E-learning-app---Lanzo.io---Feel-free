import { cacheLife, cacheTag } from "next/cache";

import type { Locale } from "@/lib/i18n/locales";

import { cms } from "./payload";
import { translator } from "@/lib/i18n/translate";

import { SETUP_SLUG } from "./route-math";
import type {
  Catalog,
  LessonRef,
  ModuleNode,
  PhaseNode,
  RouteNode,
} from "./types";

type Id = number | string;
const published = { _status: { equals: "published" } } as const;
const idOf = (v: unknown): Id | null =>
  typeof v === "number" || typeof v === "string"
    ? v
    : v && typeof v === "object" && "id" in v
      ? (v as { id: Id }).id
      : null;
const ids = (list: unknown): Id[] =>
  Array.isArray(list) ? list.map(idOf).filter((x): x is Id => x !== null) : [];

/**
 * Every published route with its phases, modules and lesson titles, in
 * order. Lesson bodies are loaded one at a time by `loadLesson`.
 *
 * Cached for a minute, so a change published in the admin shows up in the
 * app within about a minute.
 */
export async function loadCatalog(locale: Locale = "en"): Promise<Catalog> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag("content");

  const payload = await cms();
  // Text in the visitor's language; anything not translated stays English.
  const common = { depth: 0, pagination: false, limit: 0, locale } as const;

  const [models, roadmaps, phases, modules, lessons, tracks] =
    await Promise.all([
      payload.find({
        collection: "business-models",
        where: published,
        sort: ["position", "createdAt"],
        ...common,
      }),
      payload.find({ collection: "roadmaps", where: published, ...common }),
      payload.find({ collection: "phases", where: published, ...common }),
      payload.find({ collection: "modules", where: published, ...common }),
      payload.find({
        collection: "lessons",
        where: published,
        select: { title: true, slug: true, estMinutes: true, summary: true },
        ...common,
      }),
      payload.find({ collection: "categories", ...common }),
    ]);

  const lessonById = new Map<Id, LessonRef>(
    lessons.docs
      .filter((l) => l.slug)
      .map((l) => [
        l.id,
        {
          slug: l.slug!,
          title: l.title,
          minutes: l.estMinutes ?? 10,
          summary: l.summary ?? "",
        },
      ]),
  );
  const moduleById = new Map<Id, ModuleNode>(
    modules.docs.map((m) => [
      m.id,
      {
        slug: m.slug ?? String(m.id),
        title: m.title,
        lessons: ids(m.lessons)
          .map((id) => lessonById.get(id))
          .filter((x): x is LessonRef => Boolean(x)),
      },
    ]),
  );
  const phaseById = new Map<Id, PhaseNode>(
    phases.docs.map((p) => [
      p.id,
      {
        slug: p.slug ?? String(p.id),
        title: p.title,
        outcome: p.outcome ?? "",
        milestone: p.milestone?.title ?? "",
        free: p.accessTier !== "premium",
        modules: ids(p.modules)
          .map((id) => moduleById.get(id))
          .filter((x): x is ModuleNode => Boolean(x && x.lessons.length)),
      },
    ]),
  );
  const trackName = new Map<Id, string>(tracks.docs.map((t) => [t.id, t.name]));

  const routes: RouteNode[] = [];
  let setupPhase: PhaseNode | null = null;
  for (const m of models.docs) {
    const roadmap = roadmaps.docs.find((r) => idOf(r.businessModel) === m.id);
    if (!roadmap || !m.slug) continue;
    const routePhases = ids(roadmap.phases)
      .map((id) => phaseById.get(id))
      .filter((x): x is PhaseNode => Boolean(x && x.modules.length));
    // The setup phase is listed in every route's content; the app shows it
    // once, before the learner's first route, instead.
    const own = routePhases.filter((p) => p.slug !== SETUP_SLUG);
    setupPhase ??= routePhases.find((p) => p.slug === SETUP_SLUG) ?? null;
    if (!own.length) continue;
    const category = idOf(m.category);
    routes.push({
      slug: m.slug,
      name: m.name,
      summary: m.summary ?? "",
      track: (category !== null && trackName.get(category)) || "",
      difficulty: m.difficulty ?? null,
      timeToFirstResult: m.timeToFirstResult ?? null,
      budget:
        m.budgetMinUsd != null || m.budgetMaxUsd != null
          ? { min: m.budgetMinUsd ?? null, max: m.budgetMaxUsd ?? null }
          : null,
      intro: (m.intro ?? []).map(({ title, text }) => ({ title, text })),
      phases: own,
    });
  }
  const setup: RouteNode | null = setupPhase && {
    slug: SETUP_SLUG,
    name: translator(locale)("Before you begin"),
    summary: setupPhase.outcome,
    track: "",
    difficulty: "easy",
    timeToFirstResult: null,
    budget: null,
    intro: [],
    phases: [setupPhase],
  };
  return { routes, setup };
}

/** A route by its slug, including the setup mini route. */
export function findRoute(catalog: Catalog, slug: string): RouteNode | null {
  if (catalog.setup?.slug === slug) return catalog.setup;
  return catalog.routes.find((r) => r.slug === slug) ?? null;
}
