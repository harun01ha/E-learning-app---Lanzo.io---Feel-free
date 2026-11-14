import { describe, expect, it } from "vitest";

import {
  CHECK_SCORE,
  badges,
  tiered,
  builderRecord,
  everMetGoal,
  questsCompleted,
  routeBadges,
  weeklyQuests,
  weeklyStreak,
} from "./rewards";
import type { RouteOutline } from "./types";

const route: RouteOutline = {
  slug: "r",
  name: "Route",
  phases: [
    {
      title: "One",
      outcome: "",
      milestone: "",
      lessons: [
        { slug: "quick-win-r", title: "a", minutes: 5 },
        { slug: "b", title: "b", minutes: 5 },
      ],
    },
    {
      title: "Two",
      outcome: "",
      milestone: "",
      lessons: [{ slug: "c", title: "c", minutes: 5 }],
    },
  ],
};

// 2026-11-12 is a Thursday; its week starts Monday 2026-11-09.
const today = "2026-11-12";

describe("builderRecord", () => {
  it("counts only real work: lessons, actions, checks, whole phases and quests", () => {
    const record = builderRecord(
      {
        done: { "quick-win-r": today, b: today },
        built: { b: {} },
        checks: { "b#2": CHECK_SCORE.firstTry, "b#3": CHECK_SCORE.later },
      },
      [route],
    );
    expect(record).toEqual({
      lessons: 2,
      actions: 1,
      checks: 2,
      milestones: 1,
      // Two lessons this week also complete the "Finish 2 lessons" quest.
      quests: 1,
    });
  });

  it("is all zeros for an empty start", () => {
    expect(
      Object.values(
        builderRecord({ done: {}, built: {}, checks: {} }, [route]),
      ),
    ).toEqual([0, 0, 0, 0, 0]);
  });
});

describe("weeklyQuests", () => {
  it("counts this week's real work and resets on Monday", () => {
    const input = {
      done: { a: "2026-11-10", b: "2026-11-11", c: "2026-11-03" },
      built: { a: { day: "2026-11-10" } },
      checks: { "a#1": 5, "b#2": 5 },
      checkDays: { "a#1": "2026-11-10", "b#2": "2026-11-11" },
    };
    expect(
      weeklyQuests(input, today).map((q) => [q.id, q.count, q.done]),
    ).toEqual([
      ["lessons", 2, true],
      ["action", 1, true],
      ["checks", 2, false],
    ]);
    // Next Monday everything starts again.
    expect(weeklyQuests(input, "2026-11-16").every((q) => q.count === 0)).toBe(
      true,
    );
  });

  it("counts each quest once per week", () => {
    const input = {
      done: {
        a: "2026-11-03",
        b: "2026-11-04",
        c: "2026-11-10",
        d: "2026-11-11",
      },
      built: {},
      checks: {},
    };
    expect(questsCompleted(input)).toBe(2);
  });
});

describe("weeklyStreak", () => {
  const days = (...list: string[]) =>
    Object.fromEntries(list.map((d, i) => [`l${i}`, d]));

  it("counts weeks in a row with the goal met, this week once met", () => {
    const done = days(
      "2026-10-27", // week of 26 Oct
      "2026-11-03", // week of 2 Nov
      "2026-11-10", // this week
    );
    expect(weeklyStreak(done, today, 1)).toMatchObject({
      weeks: 3,
      thisWeekMet: true,
      restUsed: false,
    });
  });

  it("doesn't break while this week is still open", () => {
    const done = days("2026-10-27", "2026-11-03");
    expect(weeklyStreak(done, today, 1).weeks).toBe(2);
  });

  it("forgives one missed week (a rest week)", () => {
    const done = days("2026-10-20", "2026-10-27", "2026-11-10");
    // Week of 2 Nov missed, forgiven.
    const s = weeklyStreak(done, today, 1);
    expect(s.weeks).toBe(3);
    expect(s.restUsed).toBe(true);
  });

  it("breaks after two missed weeks in a row", () => {
    const done = days("2026-10-20", "2026-11-10");
    expect(weeklyStreak(done, today, 1).weeks).toBe(1);
  });

  it("uses the learner's own goal", () => {
    const done = days("2026-11-03", "2026-11-04", "2026-11-10");
    expect(weeklyStreak(done, today, 2).weeks).toBe(1);
    expect(everMetGoal(done, 2)).toBe(true);
    expect(everMetGoal(done, 3)).toBe(false);
  });
});

describe("badges", () => {
  it("earns badges from milestones, not taps", () => {
    const input = {
      done: { "quick-win-r": today },
      built: {},
      checks: {},
    };
    const streak = weeklyStreak(input.done, today, 3);
    const list = badges(input, [route], null, streak, false);
    const earned = list.filter((b) => b.earned).map((b) => b.id);
    expect(earned).toEqual(["first-lesson", "quick-win"]);
  });
});

describe("tiered", () => {
  it("goes bronze, silver, gold", () => {
    expect(tiered(0, [1, 10, 30], "actions")).toEqual({
      earned: false,
      tier: 0,
      next: "1 more actions for bronze.",
    });
    expect(tiered(12, [1, 10, 30], "actions")).toMatchObject({
      tier: 2,
      next: "18 more actions for gold.",
    });
    expect(tiered(30, [1, 10, 30], "actions")).toMatchObject({
      tier: 3,
      next: null,
    });
  });
});

describe("routeBadges", () => {
  const r = {
    slug: "kdp",
    name: "Amazon KDP",
    phases: [
      {
        title: "Your quick win",
        outcome: "",
        milestone: "",
        lessons: [{ slug: "q", title: "q", minutes: 5 }],
      },
      {
        title: "Pick a niche",
        outcome: "",
        milestone: "",
        lessons: [
          { slug: "a", title: "a", minutes: 5 },
          { slug: "b", title: "b", minutes: 5 },
        ],
      },
    ],
  };
  it("gives a started route one badge per phase plus one for the route", () => {
    const [kdp] = routeBadges(
      [r],
      { kdp: "2026-11-13" },
      { q: "2026-11-13", a: "2026-11-13" },
    );
    expect(kdp.badges.map((b) => [b.title, b.earned])).toEqual([
      ["Your quick win", true],
      ["Pick a niche", false],
      ["Route complete", false],
    ]);
  });
  it("leaves out routes the learner hasn't started", () => {
    expect(routeBadges([r], {}, {})).toEqual([]);
  });
  it("lists the route with the most lessons done first", () => {
    const yt = {
      ...r,
      slug: "yt",
      name: "YouTube",
      phases: [
        {
          title: "Basics",
          outcome: "",
          milestone: "",
          lessons: ["y1", "y2"].map((slug) => ({
            slug,
            title: slug,
            minutes: 5,
          })),
        },
      ],
    };
    const started = { kdp: "d", yt: "d" };
    const order = (done: Record<string, string>) =>
      routeBadges([r, yt], started, done).map((g) => g.route);
    expect(order({ q: "d" })).toEqual(["kdp", "yt"]);
    expect(order({ q: "d", y1: "d", y2: "d" })).toEqual(["yt", "kdp"]);
  });
});
