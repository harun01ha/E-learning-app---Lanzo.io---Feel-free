/**
 * Levels: one overall level for the learner, earned with XP for real work.
 *
 * XP only comes from things that move the business forward (a lesson
 * finished, a real action confirmed, a quick check right, a phase finished,
 * a week on plan), never from taps or time in the app.
 *
 * 100 levels, each a little harder than the one before. Rough guide with
 * the content of November 2026: a Quick win alone stays on level 1, the
 * free part of a route reaches about level 4, a whole route about level 20,
 * and level 100 takes most of the routes.
 *
 * Pure maths, no React: tested in xp.test.ts.
 */

/** XP for each kind of real work. */
export const XP = {
  lesson: 10,
  action: 20,
  /** A quick check right: its CHECK_SCORE (5 first try, 2 later). */
  phase: 50,
  week: 30,
} as const;

export const MAX_LEVEL = 100;

/** XP needed to reach a level (level 1 needs 0). Rounded to tens. */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  const n = Math.min(level, MAX_LEVEL) - 1;
  return Math.round((150 * Math.pow(n, 1.3)) / 10) * 10;
}

/** Ranks: a name for a band of levels, so a level means something. */
export const RANKS = [
  { from: 1, name: "Starter", about: "You're learning how it works." },
  { from: 5, name: "Explorer", about: "You've found your way in." },
  { from: 10, name: "Builder", about: "You're building the real thing." },
  { from: 15, name: "Launcher", about: "You're getting ready to sell." },
  { from: 20, name: "Operator", about: "You run it like a business." },
  { from: 30, name: "Grower", about: "You're growing what works." },
  { from: 45, name: "Scaler", about: "You're scaling with systems." },
  { from: 60, name: "Founder", about: "You think like a founder." },
  { from: 80, name: "Mogul", about: "Few learners get this far." },
  { from: 100, name: "Legend", about: "The very top. Respect." },
] as const;

export type Rank = (typeof RANKS)[number];

export function rankFor(level: number): Rank {
  let rank: Rank = RANKS[0];
  for (const r of RANKS) if (level >= r.from) rank = r;
  return rank;
}

export type XpInput = {
  lessons: number;
  actions: number;
  /** Sum of the quick check scores (5 first try, 2 later). */
  checkPoints: number;
  phases: number;
  /** Weeks where the weekly goal was met. */
  weeks: number;
};

export type XpBreakdown = {
  lessons: number;
  actions: number;
  checks: number;
  phases: number;
  weeks: number;
  total: number;
};

export function xpTotal(input: XpInput): XpBreakdown {
  const parts = {
    lessons: input.lessons * XP.lesson,
    actions: input.actions * XP.action,
    checks: input.checkPoints,
    phases: input.phases * XP.phase,
    weeks: input.weeks * XP.week,
  };
  return {
    ...parts,
    total:
      parts.lessons + parts.actions + parts.checks + parts.phases + parts.weeks,
  };
}

export type Level = {
  level: number;
  rank: Rank;
  xp: number;
  /** XP where this level started and where the next one starts. */
  from: number;
  to: number | null;
  /** XP still needed for the next level, or null at the top. */
  toNext: number | null;
  /** Share of the way to the next level, 0 to 100. */
  percent: number;
  /** The next rank and the level it starts at, or null at the top. */
  nextRank: Rank | null;
};

export function levelFor(xp: number): Level {
  let level = 1;
  while (level < MAX_LEVEL && xp >= xpForLevel(level + 1)) level++;
  const from = xpForLevel(level);
  const to = level < MAX_LEVEL ? xpForLevel(level + 1) : null;
  const rank = rankFor(level);
  const nextRank = RANKS.find((r) => r.from > level) ?? null;
  return {
    level,
    rank,
    xp,
    from,
    to,
    toNext: to === null ? null : to - xp,
    percent:
      to === null
        ? 100
        : Math.max(
            0,
            Math.min(100, Math.floor((100 * (xp - from)) / (to - from))),
          ),
    nextRank,
  };
}
