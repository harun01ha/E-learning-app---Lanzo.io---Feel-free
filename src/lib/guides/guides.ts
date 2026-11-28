import { readdir, readFile } from "fs/promises";
import path from "path";

import { cacheLife } from "next/cache";

import { parseLesson } from "@/cms/import/parse-lesson";
import {
  parseOutline,
  type OutlineSpec,
  type PhaseSpec,
} from "@/cms/import/outline";
import { showcaseRoutes } from "@/components/preorder/routes";

/**
 * The public route guides (/guides): what each route is and its full lesson
 * plan, readable without an account. Search engines and AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini) can only recommend what they can
 * read, and the app itself is behind sign-in.
 *
 * Read from the lesson files in content/, the same files "Import and
 * publish" loads into the app, at build time. Only titles, one-line
 * summaries and outcomes are shown: lesson bodies stay in the app.
 */

export type GuideLesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
};

export type GuidePhase = {
  title: string;
  outcome: string;
  milestone: string;
  free: boolean;
  lessons: GuideLesson[];
};

export type Guide = {
  slug: string;
  name: string;
  /** "How to start print on demand": the question people ask. */
  howTo: string;
  track: string;
  /** One line, from the home page route list. */
  line: string;
  summary: string;
  intro: { title: string; text: string }[];
  phases: GuidePhase[];
  lessons: number;
  freeLessons: number;
  /** Reading and doing time of every lesson, rounded to whole hours. */
  hours: number;
};

const contentDir = () => path.join(process.cwd(), "content");

async function listFiles(dir: string, ext: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) return listFiles(full, ext);
      return Promise.resolve(e.name.endsWith(ext) ? [full] : []);
    }),
  );
  return files.flat().sort();
}

/** Every route guide, in the order of the home page route list. */
export async function loadGuides(): Promise<Guide[]> {
  "use cache";
  cacheLife("max");

  const dir = contentDir();
  const lessons = new Map<string, GuideLesson>();
  for (const file of await listFiles(path.join(dir, "lessons"), ".md")) {
    const spec = parseLesson(await readFile(file, "utf8"), file);
    lessons.set(spec.slug, {
      slug: spec.slug,
      title: spec.title,
      summary: spec.summary ?? "",
      minutes: spec.estMinutes ?? 10,
    });
  }

  const outlines: OutlineSpec[] = [];
  for (const file of [
    ...(await listFiles(path.join(dir, "shared"), ".yaml")),
    ...(await listFiles(path.join(dir, "routes"), ".yaml")),
  ]) {
    outlines.push(parseOutline(await readFile(file, "utf8"), file));
  }
  return buildGuides(outlines, lessons);
}

/** Turns parsed outlines and lessons into guides (pure, for tests). */
export function buildGuides(
  outlines: OutlineSpec[],
  lessons: Map<string, GuideLesson>,
): Guide[] {
  const shared = new Map<string, PhaseSpec>();
  for (const o of outlines)
    for (const p of o.phases) if (!("ref" in p)) shared.set(p.slug, p);

  const guides: Guide[] = [];
  for (const show of showcaseRoutes) {
    const o = outlines.find((x) => x.route?.slug === show.slug);
    if (!o?.route) continue;
    const phases: GuidePhase[] = [];
    for (const entry of o.phases) {
      const p = "ref" in entry ? shared.get(entry.ref) : entry;
      if (!p) continue;
      const list = p.modules
        .flatMap((m) => m.lessons)
        .map((slug) => lessons.get(slug))
        .filter((l): l is GuideLesson => Boolean(l));
      if (!list.length) continue;
      phases.push({
        title: p.title,
        outcome: p.outcome ?? "",
        milestone: p.milestone.title,
        free: p.accessTier !== "premium",
        lessons: list,
      });
    }
    const all = phases.flatMap((p) => p.lessons);
    guides.push({
      slug: show.slug,
      name: o.route.name,
      howTo: howTo(show.slug, o.route.name),
      track: o.route.track.name,
      line: show.line,
      summary: o.route.summary ?? show.line,
      intro: o.route.intro ?? [],
      phases,
      lessons: all.length,
      freeLessons: phases
        .filter((p) => p.free)
        .reduce((n, p) => n + p.lessons.length, 0),
      hours: Math.round(all.reduce((n, l) => n + l.minutes, 0) / 60),
    });
  }
  return guides;
}

const HOW_TO: Record<string, string> = {
  "ugc-creator": "How to become a UGC creator",
  "digital-products-ai": "How to start selling digital products with AI",
  freelancing: "How to start freelancing",
};

/** The guide's title, written the way people search for it. */
function howTo(slug: string, name: string): string {
  if (HOW_TO[slug]) return HOW_TO[slug];
  const keep = /^(Amazon|Shopify|UGC|YouTube)\b/.test(name);
  return `How to start ${keep ? name : name[0].toLowerCase() + name.slice(1)}`;
}

export async function findGuide(slug: string): Promise<Guide | null> {
  // Known slugs only, so an unknown address never reads files at runtime.
  if (!showcaseRoutes.some((r) => r.slug === slug)) return null;
  return (await loadGuides()).find((g) => g.slug === slug) ?? null;
}

/** Lessons across all routes, counting shared lessons once. */
export function totalLessons(guides: Guide[]): number {
  return new Set(
    guides
      .flatMap((g) => g.phases.flatMap((p) => p.lessons))
      .map((l) => l.slug),
  ).size;
}

export type FreeLesson = GuideLesson & { phase: string; n: number };

/** The route's free lessons, in order: readable on the website. */
export function freeLessons(guide: Guide): FreeLesson[] {
  let n = 0;
  return guide.phases
    .filter((p) => p.free)
    .flatMap((p) => p.lessons.map((l) => ({ ...l, phase: p.title, n: ++n })));
}

/** The website address of a free lesson. */
export const freeLessonHref = (route: string, lesson: string) =>
  `/guides/${route}/${lesson}`;
