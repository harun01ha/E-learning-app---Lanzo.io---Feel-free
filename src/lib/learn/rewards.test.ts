import { describe, expect, it } from "vitest";

import {
  CHECK_SCORE,
  badges,
  tiered,
  builderRecord,
  everMetGoal,
  questsCompleted,
  routeMedals,
  weeksOnPlan,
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
  it("gives only the Quick win badge in the free part", () => {
    // A whole free part: quick win, 16 lessons, 15 actions, 50 first-try
    // checks, 4 phases.
    const lessons = [
      "quick-win-r",
      ...Array.from({ length: 15 }, (_, i) => `l${i}`),
    ];
    const input = {
      done: Object.fromEntries(lessons.map((l) => [l, today])),
      built: Object.fromEntries(lessons.slice(0, 15).map((l) => [l, {}])),
      checks: Object.fromEntries(
        Array.from({ length: 50 }, (_, i) => [`x#${i}`, CHECK_SCORE.firstTry]),
      ),
    };
    const streak = weeklyStreak(input.done, today, 3);
    const earned = badges(input, [route], streak)
      .filter((b) => b.earned)
      .map((b) => b.id);
    expect(earned).toEqual(["quick-win"]);
  });

  it("gives bronze once there's real, steady work", () => {
    const lessons = Array.from({ length: 25 }, (_, i) => `l${i}`);
    const input = {
      done: Object.fromEntries(lessons.map((l) => [l, today])),
      built: Object.fromEntries(lessons.map((l) => [l, {}])),
      checks: {},
    };
    const streak = weeklyStreak(input.done, today, 3);
    const list = badges(input, [route], streak);
    expect(list.find((b) => b.id === "first-action")?.tier).toBe(1);
    expect(list.find((b) => b.id === "ten-lessons")?.tier).toBe(1);
  });
});

describe("weeksOnPlan", () => {
  it("counts every week the goal was met", () => {
    const done = {
      a: "2026-10-27",
      b: "2026-11-03",
      c: "2026-11-04",
      d: "2026-11-10",
    };
    expect(weeksOnPlan(done, 1)).toBe(3);
    expect(weeksOnPlan(done, 2)).toBe(1);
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

describe("routeMedals", () => {
  const p = (title: string, slugs: string[], free = false) => ({
    title,
    outcome: "",
    milestone: "",
    free,
    lessons: slugs.map((slug) => ({ slug, title: slug, minutes: 5 })),
  });
  const r: RouteOutline = {
    slug: "kdp",
    name: "Amazon KDP",
    phases: [
      p("Your quick win", ["q"], true),
      p("Pick a niche", ["a", "b"], true),
      p("Three", ["c"]),
      p("Four", ["d"]),
      p("Five", ["e"]),
      p("Six", ["f"]),
    ],
  };
  const started = { kdp: "2026-11-13" };
  const tier = (done: Record<string, string>) =>
    routeMedals([r], started, done)[0].medal.tier;

  it("gives nothing for the Quick win alone", () => {
    expect(tier({ q: "d" })).toBe(0);
  });
  it("gives bronze for the whole free part", () => {
    expect(tier({ q: "d", a: "d", b: "d" })).toBe(1);
  });
  it("gives silver at half the route and gold for all of it", () => {
    expect(tier({ q: "d", a: "d", b: "d", c: "d" })).toBe(2);
    expect(
      tier({ q: "d", a: "d", b: "d", c: "d", d: "d", e: "d", f: "d" }),
    ).toBe(3);
  });
  it("leaves out routes the learner hasn't started", () => {
    expect(routeMedals([r], {}, {})).toEqual([]);
  });
});
