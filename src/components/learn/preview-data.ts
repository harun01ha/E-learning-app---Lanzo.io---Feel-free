/**
 * PREVIEW DATA. Not real users, not real numbers.
 *
 * The design preview pages (/preview) use this file until accounts (M3) and
 * progress tracking (M4) exist. Course structure, lesson titles, minutes and
 * lesson text come from the real course in content/. Everything about the
 * learner (name, streak, XP, progress) is a made-up example.
 *
 * Values written as "[LIKE THIS]" are PLACEHOLDERS: replace them with real,
 * checked data before any page using them goes to production. Never put an
 * invented learner count, testimonial or vote count here.
 */

export const PLACEHOLDER = (label: string) => `[${label}]`;

export type PhaseState = "done" | "current" | "locked";

export type PreviewPhase = {
  n: number;
  title: string;
  milestone: string;
  lessons: number;
  minutes: number;
  free: boolean;
  state: PhaseState;
  lessonsDone: number;
  badge: string;
};

// Sample learner. Example values only.
export const learner = {
  name: "Sam",
  streakDays: 5,
  streakFreezes: 1,
  doneToday: false,
  xp: 340,
  level: 3,
  xpForNextLevel: 500,
  lessonsPerWeek: 5,
};

// Phase titles and milestones rewritten as outcomes. Lesson counts and
// minutes are the real totals from content/lessons.
export const dropshippingPhases: PreviewPhase[] = [
  {
    n: 1,
    title: "Set yourself up to finish",
    milestone: "You know your budget limit and your weekly hours",
    lessons: 4,
    minutes: 40,
    free: true,
    state: "done",
    lessonsDone: 4,
    badge: "Planner",
  },
  {
    n: 2,
    title: "Learn how the money works",
    milestone: "You can price a product and know your country's rules",
    lessons: 8,
    minutes: 122,
    free: true,
    state: "current",
    lessonsDone: 2,
    badge: "Numbers person",
  },
  {
    n: 3,
    title: "Find a product worth testing",
    milestone: "One product passes your safety and profit checks",
    lessons: 7,
    minutes: 162,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Product hunter",
  },
  {
    n: 4,
    title: "Lock in a reliable supplier",
    milestone: "You've checked your sample and chosen your supplier",
    lessons: 6,
    minutes: 115,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Sourcer",
  },
  {
    n: 5,
    title: "Build a store people trust",
    milestone: "Your store passes the launch checklist and a test order works",
    lessons: 9,
    minutes: 340,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Store builder",
  },
  {
    n: 6,
    title: "Make videos that sell",
    milestone: "5 videos made and 2 weeks of free views to learn from",
    lessons: 6,
    minutes: 240,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Creator",
  },
  {
    n: 7,
    title: "Get ready to advertise",
    milestone: "One ad platform set up, with your stop rules written",
    lessons: 13,
    minutes: 425,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Advertiser",
  },
  {
    n: 8,
    title: "Launch your first test",
    milestone: "Your test ran, your numbers are tracked and you've decided",
    lessons: 7,
    minutes: 150,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Launcher",
  },
  {
    n: 9,
    title: "Choose your next move",
    milestone: "Your next step is planned (optional phase)",
    lessons: 5,
    minutes: 105,
    free: false,
    state: "locked",
    lessonsDone: 0,
    badge: "Strategist",
  },
];

/** Phase where the first paid test runs ("Launch your first test"). */
export const TEST_PHASE = 8;

export const currentLesson = {
  phase: 2,
  number: 3,
  title: "The profit sheet",
  minutes: 20,
  // Resumes at step 5 of 6 (checklist + task = 5 min left).
  minutesLeft: 5,
  href: "/preview/dropshipping/the-profit-sheet",
};

export const nextLesson = {
  title: "Your break-even cost per purchase",
  minutes: 12,
  teaser: "Find the most you can pay for ads per sale and still make a profit.",
};

/**
 * Route progress with an "endowed" head start: finishing onboarding counts
 * as the first 5%, so nobody starts a route at zero.
 */
export function routeProgress(phases: PreviewPhase[]) {
  const total = phases.reduce((s, p) => s + p.lessons, 0);
  const done = phases.reduce((s, p) => s + p.lessonsDone, 0);
  return {
    total,
    done,
    percent: Math.round(5 + (95 * done) / total),
  };
}

/**
 * Weeks until the learner reaches the test phase at their current pace.
 * Counts lessons only: waiting for samples or the 2-week organic run adds time.
 */
export function weeksToTestPhase(
  phases: PreviewPhase[],
  lessonsPerWeek: number,
) {
  const left = phases
    .filter((p) => p.n < TEST_PHASE)
    .reduce((s, p) => s + (p.lessons - p.lessonsDone), 0);
  return Math.max(1, Math.ceil(left / lessonsPerWeek));
}

export function phasesToTest(phases: PreviewPhase[]) {
  const current = phases.find((p) => p.state === "current")?.n ?? 1;
  return TEST_PHASE - current;
}

export type ComingSoonRoute = {
  slug: string;
  name: string;
  outcome: string;
  icon:
    | "box"
    | "package"
    | "shirt"
    | "camera"
    | "video"
    | "film"
    | "file"
    | "book"
    | "laptop"
    | "share";
  votes: string;
};

// Not written yet. Outcome lines are ours; votes are PLACEHOLDERS.
export const comingSoon: ComingSoonRoute[] = [
  {
    slug: "amazon-fba",
    name: "Amazon FBA",
    outcome: "Sell on Amazon and let Amazon store and ship for you",
    icon: "box",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "print-on-demand",
    name: "Print on demand",
    outcome: "Sell your own designs, printed only when someone orders",
    icon: "shirt",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "digital-products",
    name: "Digital products",
    outcome:
      "Make something once, like a template or guide, and sell it again and again",
    icon: "file",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "ugc-creator",
    name: "UGC creator",
    outcome: "Get paid by brands to film short videos of their products",
    icon: "camera",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "faceless-youtube",
    name: "Faceless YouTube",
    outcome: "Grow a YouTube channel without showing your face",
    icon: "video",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "amazon-kdp",
    name: "Amazon KDP",
    outcome: "Self-publish books on Amazon, printed only when someone orders",
    icon: "book",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "freelancing",
    name: "Freelancing",
    outcome: "Sell a skill you already have to clients online",
    icon: "laptop",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "social-media-management",
    name: "Social media management",
    outcome: "Run social media accounts for local businesses",
    icon: "share",
    votes: PLACEHOLDER("VOTES"),
  },
  {
    slug: "amazon-fbm",
    name: "Amazon FBM",
    outcome: "Sell on Amazon and ship the orders yourself",
    icon: "package",
    votes: PLACEHOLDER("VOTES"),
  },
];

export const dropshippingCard = {
  name: "Shopify dropshipping",
  outcome: "Sell products online without holding stock",
  difficulty: "Medium",
  // Real: sum of lesson minutes, all 9 phases.
  time: "About 28 h of lessons",
  // Real: the worked example total in lesson 2.5 ("What it costs to start").
  cost: "Example budget: about $460",
  learners: PLACEHOLDER("LEARNER COUNT"),
};

export const testimonial = {
  quote: PLACEHOLDER(
    "TESTIMONIAL: a real quote from a beta learner, used with permission",
  ),
  who: PLACEHOLDER("NAME, COUNTRY"),
};
