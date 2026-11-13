import { describe, expect, it } from "vitest";

import { builderProfile, suggestGoal } from "./profile";

// 2026-11-13 is a Friday; its week starts Monday 2026-11-09.
const today = "2026-11-13";
const lessons = (days: string[]) =>
  Object.fromEntries(days.map((d, i) => [`l${i}`, d]));

describe("suggestGoal", () => {
  it("waits for two full weeks of activity", () => {
    expect(
      suggestGoal(lessons(["2026-11-03", "2026-11-04"]), today, 3),
    ).toBeNull();
  });

  it("raises the goal when both weeks beat it easily", () => {
    const done = lessons([
      ...Array(6).fill("2026-10-27"),
      ...Array(5).fill("2026-11-03"),
    ]);
    expect(suggestGoal(done, today, 3)).toEqual({
      goal: 5,
      average: 5.5,
      direction: "up",
    });
  });

  it("lowers the goal when both weeks missed it", () => {
    const done = lessons(["2026-10-27", "2026-11-03", "2026-11-04"]);
    expect(suggestGoal(done, today, 5)).toMatchObject({
      goal: 2,
      direction: "down",
    });
  });

  it("keeps the goal when it already fits", () => {
    const done = lessons([
      ...Array(3).fill("2026-10-27"),
      ...Array(4).fill("2026-11-03"),
    ]);
    expect(suggestGoal(done, today, 3)).toBeNull();
  });
});

describe("builderProfile", () => {
  const route = (slug: string, name: string, ls: string[]) => ({
    slug,
    name,
    phases: [
      {
        title: "P",
        outcome: "",
        milestone: "",
        lessons: ls.map((l) => ({ slug: l, title: l, minutes: 5 })),
      },
    ],
  });

  it("only states facts there is data for", () => {
    expect(
      builderProfile({
        done: {},
        built: {},
        open: {},
        checks: {},
        routes: [],
        today,
      }),
    ).toEqual([]);
  });

  it("finds the building day, pace, actions, checks and strongest route", () => {
    const facts = builderProfile({
      // Four Tuesdays and one Wednesday, over two weeks.
      done: {
        a: "2026-11-03",
        b: "2026-11-03",
        c: "2026-11-10",
        d: "2026-11-10",
        e: "2026-11-11",
      },
      built: { a: {} },
      open: { c: {} },
      checks: { "a#1": 5, "a#2": 5, "b#1": 2, "b#2": 5 },
      routes: [
        route("kdp", "Amazon KDP", ["a", "b", "c"]),
        route("yt", "YouTube", ["d"]),
      ],
      today,
    });
    expect(Object.fromEntries(facts.map((f) => [f.id, f.value]))).toEqual({
      day: "Tuesdays (4 of your 5 lessons)",
      pace: "About 2.5 lessons a week",
      actions: "1 done, 1 still to do",
      checks: "75% (3 of 4)",
      route: "Amazon KDP (3 lessons)",
    });
  });
});
