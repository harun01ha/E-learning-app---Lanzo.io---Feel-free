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
  /** Free plan: phases up to the route's first real milestone. */
  free: boolean;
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
  /** What the business is, in a few short points (the route intro). */
  intro: { title: string; text: string }[];
  phases: PhaseNode[];
};

export type Catalog = {
  routes: RouteNode[];
  /**
   * The short setup every learner does once (money plan, time plan, rules),
   * shown as its own mini route instead of at the start of every route.
   */
  setup: RouteNode | null;
};

/** A route reduced to what progress screens need in the browser. */
export type RouteOutline = {
  slug: string;
  name: string;
  phases: {
    title: string;
    outcome: string;
    milestone: string;
    free?: boolean;
    lessons: { slug: string; title: string; minutes: number }[];
  }[];
};

/** What the quiz and the first-time Home need to know about a route. */
export type RouteCardData = {
  slug: string;
  name: string;
  summary: string;
  track: string;
  lessons: number;
  /** Lessons in the free plan. */
  freeLessons?: number;
};

/** One file in a reward pack, ready to download. */
export type PackItem = {
  title: string;
  kind: "spreadsheet" | "template" | "checklist" | "guide";
  description: string;
  url: string;
  filename: string;
  /** Bytes, if known. */
  size: number | null;
};

/** A reward pack, unlocked by confirming one lesson's action. */
export type PackData = {
  slug: string;
  title: string;
  summary: string;
  route: string | null;
  unlockedBy: { slug: string; title: string };
  items: PackItem[];
};
