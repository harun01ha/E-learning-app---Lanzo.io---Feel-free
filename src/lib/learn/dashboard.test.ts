import { describe, expect, it } from "vitest";

import {
  addDays,
  levelBar,
  nextReward,
  routeLevel,
  weekMessage,
  weekStart,
  weekStats,
} from "./dashboard";
import type { PackData, RouteOutline } from "./types";

const phase = (title: string, slugs: string[]) => ({
  title,
  outcome: "",
  milestone: "",
  lessons: slugs.map((slug) => ({ slug, title: slug, minutes: 10 })),
});
const route: RouteOutline = {
  slug: "r",
  name: "R",
  phases: [
    phase("One", ["a", "b"]),
    phase("Two", ["c"]),
    phase("Three", ["d"]),
    phase("Four", ["e"]),
  ],
};

describe("routeLevel", () => {
  it("climbs with whole phases done", () => {
    expect(routeLevel(route, {}).name).toBe("Explorer");
    expect(routeLevel(route, { a: 1 }).name).toBe("Explorer");
    expect(routeLevel(route, { a: 1, b: 1 }).name).toBe("Builder");
    expect(routeLevel(route, { a: 1, b: 1, c: 1 }).name).toBe("Launcher");
    expect(routeLevel(route, { a: 1, b: 1, c: 1, d: 1, e: 1 }).name).toBe(
      "Operator",
    );
  });

  it("says what unlocks the next level", () => {
    expect(routeLevel(route, { a: 1 }).next).toEqual({
      name: "Builder",
      phasesNeeded: 1,
      phaseTitle: "One",
    });
    expect(routeLevel(route, { a: 1, b: 1 }).next).toEqual({
      name: "Launcher",
      phasesNeeded: 1,
      phaseTitle: "Two",
    });
    expect(routeLevel(route, { a: 1, b: 1, c: 1, d: 1, e: 1 }).next).toBeNull();
  });
});

describe("weekly plan", () => {
  it("finds the Monday of a week", () => {
    expect(weekStart("2026-11-12")).toBe("2026-11-09"); // Thursday
    expect(weekStart("2026-11-09")).toBe("2026-11-09"); // Monday
    expect(weekStart("2026-11-15")).toBe("2026-11-09"); // Sunday
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("counts this week's lessons by day and last week's total", () => {
    const w = weekStats(
      {
        a: "2026-11-09",
        b: "2026-11-09",
        c: "2026-11-11",
        old: "2026-11-05",
        older: "2026-10-01",
      },
      "2026-11-12",
      3,
    );
    expect(w.count).toBe(3);
    expect(w.met).toBe(true);
    expect(w.lastWeek).toBe(1);
    expect(w.days.map((d) => d.lessons)).toEqual([2, 0, 1, 0, 0, 0, 0]);
    expect(w.days[3].today).toBe(true);
    expect(w.days[4].future).toBe(true);
    expect(w.daysLeft).toBe(4);
  });

  it("speaks kindly about the week", () => {
    const w = (count: number, today: string) =>
      weekStats(
        Object.fromEntries(
          Array.from({ length: count }, (_, i) => [`l${i}`, "2026-11-09"]),
        ),
        today,
        3,
      );
    expect(weekMessage(w(0, "2026-11-09"))).toBe(
      "New week. Your goal: 3 lessons.",
    );
    expect(weekMessage(w(1, "2026-11-14"))).toBe(
      "2 lessons to go, 2 days left.",
    );
    expect(weekMessage(w(3, "2026-11-14"))).toBe(
      "Weekly goal done. Anything more is a bonus.",
    );
  });
});

describe("nextReward", () => {
  const r: RouteOutline = {
    slug: "kdp",
    name: "Amazon KDP",
    phases: [
      {
        title: "Your quick win",
        outcome: "",
        milestone: "",
        lessons: [{ slug: "q", title: "Quick win", minutes: 5 }],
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
  const pack: PackData = {
    slug: "starter-kdp",
    title: "KDP starter pack",
    summary: "",
    route: "kdp",
    unlockedBy: { slug: "q", title: "Quick win" },
    items: [],
  };
  it("points at the locked starter pack first", () => {
    expect(nextReward(r, [pack], {}, {})).toMatchObject({
      kind: "pack",
      title: "KDP starter pack",
      href: "/learn/routes/kdp/q",
    });
  });
  it("then at the badge of the phase in progress", () => {
    expect(nextReward(r, [pack], { q: "d", a: "d" }, { q: {} })).toEqual({
      kind: "badge",
      id: "kdp:phase-2",
      title: "Pick a niche",
      left: "1 lesson left to earn this badge.",
      href: "/learn/routes/kdp/b",
    });
  });
  it("is empty when the route is finished", () => {
    expect(nextReward(r, [], { q: "d", a: "d", b: "d" }, {})).toBeNull();
  });
});

describe("levelBar", () => {
  const r = {
    slug: "x",
    name: "X",
    phases: [1, 2, 3, 4].map((n) => ({
      title: `P${n}`,
      outcome: "",
      milestone: "",
      lessons: [
        { slug: `${n}a`, title: "", minutes: 5 },
        { slug: `${n}b`, title: "", minutes: 5 },
      ],
    })),
  };
  it("marks each level where its phases end", () => {
    const bar = levelBar(r, { "1a": 1 });
    expect(bar.marks.map((m) => m.at)).toEqual([0, 25, 50, 100]);
    expect(bar).toMatchObject({ done: 1, total: 8, toNext: 1 });
    expect(bar.level.name).toBe("Explorer");
  });
  it("counts lessons to the next level", () => {
    const bar = levelBar(r, { "1a": 1, "1b": 1 });
    expect(bar.level.name).toBe("Builder");
    expect(bar.toNext).toBe(2);
    expect(bar.toNextPercent).toBe(0);
    expect(levelBar(r, { "1a": 1, "1b": 1, "2a": 1 }).toNextPercent).toBe(50);
  });
});
