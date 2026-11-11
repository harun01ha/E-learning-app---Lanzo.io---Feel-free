/** The published course content, as the student app sees it. */

export type LessonRef = {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
};

export type ModuleNode = { slug: string; title: string; lessons: LessonRef[] };

export type PhaseNode = {
  slug: string;
  title: string;
  outcome: string;
  milestone: string;
  modules: ModuleNode[];
};

export type RouteNode = {
  slug: string;
  name: string;
  summary: string;
  track: string;
  difficulty: "easy" | "medium" | "hard" | null;
  timeToFirstResult: string | null;
  budget: { min: number | null; max: number | null } | null;
  phases: PhaseNode[];
};

export type Catalog = { routes: RouteNode[] };

/** A route reduced to what progress screens need in the browser. */
export type RouteOutline = {
  slug: string;
  name: string;
  phases: {
    title: string;
    outcome: string;
    milestone: string;
    lessons: { slug: string; title: string; minutes: number }[];
  }[];
};
