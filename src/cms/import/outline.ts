import { parse as parseYaml } from "yaml";

/**
 * A route's outline (content/routes/<route>/outline.yaml): the route, its
 * roadmap, and the phases, modules and lesson order. A phase can be a
 * reference to a shared phase (`ref: start-here`) defined in content/shared.
 */
export type ModuleSpec = {
  slug: string;
  title: string;
  outcome?: string;
  lessons: string[];
};

export type PhaseSpec = {
  slug: string;
  title: string;
  outcome?: string;
  accessTier: "free" | "premium";
  milestone: { title: string; description?: string };
  modules: ModuleSpec[];
};

export type PhaseEntry = PhaseSpec | { ref: string };

export type ResourceSpec = {
  title: string;
  url: string;
  kind: "video" | "doc" | "article" | "tool_page";
  language?: "en" | "es" | "zh" | "ru";
  publisher?: string;
  author?: string;
  licenseNote?: string;
};

export type ToolSpec = {
  name: string;
  url: string;
  costText?: string;
  freeTier?: boolean;
  affiliate?: boolean;
};

export type OutlineSpec = {
  route?: {
    slug: string;
    name: string;
    track: { slug: string; name: string };
    summary?: string;
    /** What the business is, in a few short points for the route intro. */
    intro?: { title: string; text: string }[];
  };
  roadmap?: { title: string; version?: number };
  phases: PhaseEntry[];
  resources: ResourceSpec[];
  tools: ToolSpec[];
};

export function parseOutline(
  source: string,
  file = "outline.yaml",
): OutlineSpec {
  const raw = (parseYaml(source) ?? {}) as Record<string, unknown>;
  const fail = (message: string): never => {
    throw new Error(`${file}: ${message}`);
  };

  const phases = (asArray(raw.phases) as Record<string, unknown>[]).map(
    (p, i): PhaseEntry => {
      if (typeof p.ref === "string") return { ref: p.ref };
      if (!p.slug || !p.title) fail(`phase ${i + 1} needs a slug and a title`);
      const milestone = (p.milestone ?? {}) as Record<string, unknown>;
      if (!milestone.title) fail(`phase "${p.slug}" needs a milestone title`);
      return {
        slug: String(p.slug),
        title: String(p.title),
        outcome: p.outcome ? String(p.outcome) : undefined,
        accessTier: p.accessTier === "premium" ? "premium" : "free",
        milestone: {
          title: String(milestone.title),
          description: milestone.description
            ? String(milestone.description)
            : undefined,
        },
        modules: (asArray(p.modules) as Record<string, unknown>[]).map(
          (m, j) => {
            if (!m.slug || !m.title)
              fail(`module ${j + 1} of "${p.slug}" needs a slug and a title`);
            return {
              slug: String(m.slug),
              title: String(m.title),
              outcome: m.outcome ? String(m.outcome) : undefined,
              lessons: asArray(m.lessons).map(String),
            };
          },
        ),
      };
    },
  );

  const route = raw.route as OutlineSpec["route"] | undefined;
  if (route && (!route.slug || !route.name || !route.track?.slug)) {
    fail("route needs a slug, a name and a track");
  }

  return {
    route,
    roadmap: raw.roadmap as OutlineSpec["roadmap"],
    phases,
    resources: asArray(raw.resources) as ResourceSpec[],
    tools: asArray(raw.tools) as ToolSpec[],
  };
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

/**
 * Reading order of every lesson, from the route outlines, as "02.05" for
 * phase 2, lesson 5. Zero-padded so it sorts correctly as text.
 * Shared phases (`ref`) take their number from the route that uses them.
 * The one-time setup (start-here) is phase "00", so the numbers match the
 * phase numbers the student app shows and the "Lesson 3.4" references in
 * the lessons.
 */
export function lessonOrder(outlines: OutlineSpec[]): Map<string, string> {
  const phases = new Map<string, PhaseSpec>();
  for (const o of outlines) {
    for (const p of o.phases) if (!("ref" in p)) phases.set(p.slug, p);
  }
  const order = new Map<string, string>();
  const pad = (n: number) => String(n).padStart(2, "0");
  for (const o of outlines) {
    if (!o.route) continue;
    const setupFirst =
      "ref" in (o.phases[0] ?? {}) &&
      (o.phases[0] as { ref: string }).ref === "start-here";
    o.phases.forEach((entry, i) => {
      const phase = "ref" in entry ? phases.get(entry.ref) : entry;
      const n = setupFirst ? i : i + 1;
      const slugs = phase?.modules.flatMap((m) => m.lessons) ?? [];
      slugs.forEach((slug, j) => {
        if (!order.has(slug)) order.set(slug, `${pad(n)}.${pad(j + 1)}`);
      });
    });
  }
  return order;
}

/**
 * The phases, modules and lessons that some route's roadmap actually uses.
 * "Import and publish" publishes only these, so a lesson file that no route
 * uses yet stays a draft and never shows up in the app or in search.
 */
export function usedContent(outlines: OutlineSpec[]): {
  phases: Set<string>;
  modules: Set<string>;
  lessons: Set<string>;
} {
  const defined = new Map<string, PhaseSpec>();
  for (const o of outlines)
    for (const p of o.phases) if (!("ref" in p)) defined.set(p.slug, p);
  const phases = new Set<string>();
  const modules = new Set<string>();
  const lessons = new Set<string>();
  for (const o of outlines) {
    if (!o.route || !o.roadmap) continue;
    for (const entry of o.phases) {
      const phase = "ref" in entry ? defined.get(entry.ref) : entry;
      if (!phase) continue;
      phases.add(phase.slug);
      for (const m of phase.modules) {
        modules.add(m.slug);
        for (const l of m.lessons) lessons.add(l);
      }
    }
  }
  return { phases, modules, lessons };
}
