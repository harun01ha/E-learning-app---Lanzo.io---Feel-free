import { describe, expect, it } from "vitest";

import {
  XP,
  badges,
  everMetGoal,
  lessonXp,
  weeklyStreak,
  xpBreakdown,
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

describe("xpBreakdown", () => {
  it("counts only real learning: lessons, actions, checks and whole phases", () => {
    const xp = xpBreakdown(
      {
        done: { "quick-win-r": today, b: today },
        built: { b: {} },
        checks: { "b#2": XP.checkFirstTry, "b#3": XP.checkLater },
      },
      [route],
    );
    expect(xp).toEqual({
      lessons: 20,
      actions: 15,
      checks: 7,
      phases: 50,
      total: 92,
    });
  });

  it("gives nothing for an empty start", () => {
    expect(
      xpBreakdown({ done: {}, built: {}, checks: {} }, [route]).total,
    ).toBe(0);
  });
});

describe("lessonXp", () => {
  it("rewards the first finish only", () => {
    expect(
      lessonXp({ firstTime: true, action: true, checks: 5, endsPhase: true }),
    ).toBe(80);
    expect(
      lessonXp({ firstTime: false, action: true, checks: 5, endsPhase: true }),
    ).toBe(0);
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
