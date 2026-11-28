import { describe, expect, it } from "vitest";

import { coachLine, type CoachInput } from "./coach";
import type { WeekStats } from "./dashboard";
import type { RouteOutline } from "./types";

const route = (
  slug: string,
  name: string,
  lessons: string[],
): RouteOutline => ({
  slug,
  name,
  phases: [
    {
      title: "Basics",
      outcome: "",
      milestone: "",
      lessons: lessons.map((l) => ({ slug: l, title: l, minutes: 5 })),
    },
  ],
});
const kdp = route("kdp", "Amazon KDP", ["k1", "k2"]);
const yt = route("yt", "Faceless YouTube", ["y1", "y2"]);

const week = (o: Partial<WeekStats> = {}): WeekStats => ({
  goal: 3,
  count: 0,
  met: false,
  lastWeek: 0,
  days: [],
  daysLeft: 6,
  ...o,
});
const base: CoachInput = {
  today: "2026-11-13",
  done: {},
  openActions: 0,
  routes: { kdp: "2026-11-13" },
  checks: {},
  week: week(),
  reward: null,
};

describe("coachLine", () => {
  it("asks for the actions first when several are still to do", () => {
    expect(coachLine({ ...base, openActions: 3 }, [kdp])?.id).toBe(
      "open-actions",
    );
  });

  it("brings back a route that went quiet", () => {
    const line = coachLine(
      { ...base, routes: { kdp: "2026-11-13", yt: "2026-11-06" } },
      [kdp, yt],
    );
    expect(line?.line).toBe(
      "You haven't opened Faceless YouTube in 7 days. 10 minutes on it today?",
    );
  });

  it("nudges near the end of the week when the goal is close", () => {
    const line = coachLine({ ...base, week: week({ count: 2, daysLeft: 2 }) }, [
      kdp,
    ]);
    expect(line?.line).toBe(
      "1 lesson to reach this week's goal, with 2 days left. You've got this.",
    );
  });

  it("points at a phase one lesson from done", () => {
    const line = coachLine(
      {
        ...base,
        reward: {
          kind: "milestone",
          title: "Pick a niche",
          left: "1 lesson left to finish this phase.",
          lessonsLeft: 1,
          href: "/",
        },
      },
      [kdp],
    );
    expect(line?.id).toBe("badge-close");
  });

  it("suggests slowing down when quick checks often go wrong", () => {
    const checks = Object.fromEntries(
      Array.from({ length: 6 }, (_, i) => [`l#${i}`, i < 2 ? 5 : 2]),
    );
    expect(coachLine({ ...base, checks }, [kdp])?.id).toBe("checks");
  });

  it("says nothing when there's nothing useful to say", () => {
    expect(coachLine(base, [kdp])).toBeNull();
  });

  it("never mentions money", () => {
    const inputs: CoachInput[] = [
      { ...base, openActions: 2 },
      { ...base, week: week({ count: 5, met: true }) },
    ];
    for (const i of inputs)
      expect(coachLine(i, [kdp])?.line).not.toMatch(/\$|money|income|rich/i);
  });
});
