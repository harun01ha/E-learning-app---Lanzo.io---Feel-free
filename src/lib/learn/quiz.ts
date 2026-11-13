/**
 * "Which business fits you?" A short quiz that points a beginner to the
 * route that suits their money, time and style best.
 *
 * Each answer adds points to some routes and takes points from others. An
 * answer can also carry a short reason; the result shows the reasons behind
 * the routes it picks, so the learner sees why, not just what.
 *
 * Pure data and maths, no React: tested in quiz.test.ts.
 */

export type RouteSlug =
  | "shopify-dropshipping"
  | "print-on-demand"
  | "amazon-fba"
  | "amazon-fbm"
  | "ugc-creator"
  | "faceless-youtube"
  | "amazon-kdp"
  | "freelancing"
  | "digital-products-ai";

export type QuizOption = {
  id: string;
  label: string;
  hint?: string;
  /** Points per route. Missing routes get 0. */
  points: Partial<Record<RouteSlug, number>>;
  /** Shown as "why it fits" for routes this answer gives 2 or more points. */
  reason?: string;
  /**
   * Deal-breakers: routes this answer rules out, however well they score
   * on the other answers (no money rules out buying stock, "never on
   * camera" rules out UGC). They are ranked after every other route.
   */
  rulesOut?: RouteSlug[];
};

export type QuizQuestion = {
  id: string;
  question: string;
  hint?: string;
  options: QuizOption[];
};

export const QUIZ: QuizQuestion[] = [
  {
    id: "money",
    question: "How much money could you put in over the first 3 months?",
    hint: "Money you could lose without it hurting you.",
    options: [
      {
        id: "none",
        label: "Almost nothing",
        points: {
          freelancing: 4,
          "ugc-creator": 4,
          "digital-products-ai": 2,
          "faceless-youtube": 2,
          "amazon-kdp": 1,
          "print-on-demand": 0,
          "shopify-dropshipping": -4,
          "amazon-fbm": -5,
          "amazon-fba": -8,
        },
        reason: "You can start with almost no money",
        rulesOut: ["amazon-fba", "amazon-fbm", "shopify-dropshipping"],
      },
      {
        id: "low",
        label: "Up to $300",
        points: {
          freelancing: 2,
          "ugc-creator": 2,
          "digital-products-ai": 3,
          "faceless-youtube": 2,
          "amazon-kdp": 3,
          "print-on-demand": 3,
          "shopify-dropshipping": -2,
          "amazon-fbm": -3,
          "amazon-fba": -6,
        },
        reason: "It fits a small starting budget",
      },
      {
        id: "mid",
        label: "$300 to $1,500",
        points: {
          "shopify-dropshipping": 3,
          "print-on-demand": 2,
          "amazon-kdp": 2,
          "digital-products-ai": 1,
          "amazon-fbm": 1,
          "amazon-fba": -2,
        },
        reason: "Your budget covers a first real test",
      },
      {
        id: "high",
        label: "More than $1,500",
        points: {
          "amazon-fba": 4,
          "amazon-fbm": 3,
          "shopify-dropshipping": 3,
          "print-on-demand": 1,
        },
        reason: "Your budget is enough for your own product stock",
      },
    ],
  },
  {
    id: "time",
    question: "How many hours a week can you give it?",
    options: [
      {
        id: "lt5",
        label: "Less than 5",
        points: {
          "amazon-kdp": 2,
          "digital-products-ai": 2,
          "print-on-demand": 1,
          "faceless-youtube": -1,
          "shopify-dropshipping": -1,
        },
        reason: "It can move forward in a few hours a week",
      },
      {
        id: "5to10",
        label: "5 to 10",
        points: {
          "amazon-kdp": 1,
          "digital-products-ai": 1,
          "print-on-demand": 1,
          freelancing: 1,
          "ugc-creator": 1,
        },
      },
      {
        id: "10to20",
        label: "10 to 20",
        points: {
          "faceless-youtube": 2,
          "shopify-dropshipping": 2,
          "amazon-fbm": 1,
          freelancing: 1,
        },
        reason: "Your weekly time suits a route with more moving parts",
      },
      {
        id: "20plus",
        label: "More than 20",
        points: {
          "faceless-youtube": 2,
          "shopify-dropshipping": 2,
          "amazon-fba": 2,
          "amazon-fbm": 2,
          freelancing: 2,
        },
        reason: "You have the time for a hands-on route",
      },
    ],
  },
  {
    id: "camera",
    question: "How do you feel about being on camera?",
    options: [
      {
        id: "face",
        label: "Happy to film myself",
        points: { "ugc-creator": 5, "faceless-youtube": -1 },
        reason: "You're happy on camera, which brands pay for",
      },
      {
        id: "hands",
        label: "Hands and voice are fine, not my face",
        points: { "ugc-creator": 2, "faceless-youtube": 2 },
        reason: "Your hands and voice are enough here",
      },
      {
        id: "none",
        label: "I'd rather not appear at all",
        points: { "ugc-creator": -6, "faceless-youtube": 3 },
        reason: "You never need to show yourself",
        rulesOut: ["ugc-creator"],
      },
    ],
  },
  {
    id: "enjoy",
    question: "Which sounds most like you?",
    options: [
      {
        id: "make",
        label: "Making things: designs, writing, templates",
        points: {
          "print-on-demand": 3,
          "amazon-kdp": 3,
          "digital-products-ai": 3,
        },
        reason:
          "You enjoy making things, and here what you make is what you sell",
      },
      {
        id: "sell",
        label: "Finding products and selling them",
        points: {
          "shopify-dropshipping": 3,
          "amazon-fba": 3,
          "amazon-fbm": 3,
        },
        reason: "You enjoy finding products and selling them",
      },
      {
        id: "help",
        label: "Helping people with a skill",
        points: { freelancing: 4, "ugc-creator": 1 },
        reason: "You like helping clients with a skill",
      },
      {
        id: "video",
        label: "Making videos",
        points: { "faceless-youtube": 4, "ugc-creator": 3 },
        reason: "You enjoy making videos",
      },
    ],
  },
  {
    id: "speed",
    question: "What matters more to you right now?",
    options: [
      {
        id: "soon",
        label: "Getting paid soon, even if it's small",
        points: {
          freelancing: 3,
          "ugc-creator": 3,
          "faceless-youtube": -2,
          "amazon-kdp": -1,
        },
        reason: "Clients pay for work, so money can come sooner",
      },
      {
        id: "build",
        label: "Building something that can grow, even if it starts slowly",
        points: {
          "faceless-youtube": 2,
          "amazon-kdp": 2,
          "digital-products-ai": 2,
          "amazon-fba": 1,
          "print-on-demand": 1,
        },
        reason: "What you make can keep selling over time",
      },
    ],
  },
  {
    id: "products",
    question: "Would you deal with physical products?",
    options: [
      {
        id: "ship",
        label: "Yes, I can pack and ship from home",
        points: { "amazon-fbm": 4, "amazon-fba": 1 },
        reason: "You're fine packing and shipping orders yourself",
      },
      {
        id: "others",
        label: "Yes, if someone else stores and ships them",
        points: {
          "amazon-fba": 3,
          "shopify-dropshipping": 3,
          "print-on-demand": 3,
          "amazon-fbm": -2,
        },
        reason: "Someone else stores and ships the products for you",
      },
      {
        id: "digital",
        label: "No, I'd rather keep it all online",
        points: {
          "digital-products-ai": 3,
          freelancing: 2,
          "faceless-youtube": 2,
          "amazon-kdp": 2,
          "ugc-creator": 1,
          "amazon-fbm": -4,
          "amazon-fba": -3,
          "shopify-dropshipping": -2,
        },
        reason: "There's nothing physical to store or ship",
        rulesOut: ["amazon-fba", "amazon-fbm", "shopify-dropshipping"],
      },
    ],
  },
  {
    id: "skill",
    question: "Do you have a skill people pay for?",
    hint: "For example writing, design, video editing, coding or marketing.",
    options: [
      {
        id: "yes",
        label: "Yes, I'm already good at something",
        points: { freelancing: 5, "digital-products-ai": 1 },
        reason: "You can sell a skill you already have",
      },
      {
        id: "some",
        label: "A little, and I'm happy to learn",
        points: { freelancing: 2, "digital-products-ai": 1 },
      },
      {
        id: "no",
        label: "Not yet",
        points: {
          freelancing: -3,
          "shopify-dropshipping": 1,
          "print-on-demand": 1,
          "amazon-kdp": 1,
        },
        reason: "You can start without a special skill",
      },
    ],
  },
  {
    id: "people",
    question: "How do you feel about messaging clients or brands yourself?",
    options: [
      {
        id: "fine",
        label: "Fine, I like talking to people",
        points: { freelancing: 3, "ugc-creator": 3 },
        reason: "You're fine reaching out to clients",
      },
      {
        id: "practice",
        label: "OK, with some practice",
        points: { freelancing: 1, "ugc-creator": 1 },
      },
      {
        id: "rather-not",
        label: "I'd rather not",
        points: {
          freelancing: -4,
          "ugc-creator": -3,
          "amazon-kdp": 2,
          "print-on-demand": 2,
          "digital-products-ai": 1,
          "faceless-youtube": 1,
        },
        reason: "Customers find you, so there's no cold messaging",
        rulesOut: ["freelancing", "ugc-creator"],
      },
    ],
  },
];

export type QuizAnswers = Record<string, string>;

export type RouteMatch = {
  slug: string;
  score: number;
  /** Up to 3 reasons, from the answers that helped this route most. */
  reasons: string[];
};

/**
 * Ranks the routes for a set of answers, best first. Only routes in
 * `available` are ranked (a route not published yet is never suggested).
 * Routes an answer rules out come after all the others, whatever their
 * score. Ties keep the order of `available`.
 */
export function rankRoutes(
  answers: QuizAnswers,
  available: string[],
): RouteMatch[] {
  const picked = QUIZ.flatMap((q) => {
    const o = q.options.find((x) => x.id === answers[q.id]);
    return o ? [o] : [];
  });
  return available
    .map((slug, order) => {
      const scored = picked.map((o) => ({
        o,
        pts: o.points[slug as RouteSlug] ?? 0,
      }));
      const score = scored.reduce((t, x) => t + x.pts, 0);
      const out = picked.some((o) => o.rulesOut?.includes(slug as RouteSlug));
      const reasons = scored
        .filter((x) => x.pts >= 2 && x.o.reason)
        .sort((a, b) => b.pts - a.pts)
        .slice(0, 3)
        .map((x) => x.o.reason!);
      return { slug, score, reasons, order, out };
    })
    .sort(
      (a, b) =>
        Number(a.out) - Number(b.out) || b.score - a.score || a.order - b.order,
    )
    .map(({ slug, score, reasons }) => ({ slug, score, reasons }));
}

export function isComplete(answers: QuizAnswers) {
  return QUIZ.every((q) => q.options.some((o) => o.id === answers[q.id]));
}
