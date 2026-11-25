import { describe, expect, it } from "vitest";

import { levelFor, rankFor, xpForLevel, xpTotal, MAX_LEVEL } from "./xp";

describe("xpForLevel", () => {
  it("gets harder with every level (give or take rounding)", () => {
    for (let l = 2; l < MAX_LEVEL; l++)
      expect(xpForLevel(l + 1) - xpForLevel(l)).toBeGreaterThanOrEqual(
        xpForLevel(l) - xpForLevel(l - 1) - 10,
      );
    expect(xpForLevel(MAX_LEVEL) - xpForLevel(MAX_LEVEL - 1)).toBeGreaterThan(
      3 * (xpForLevel(3) - xpForLevel(2)),
    );
  });
});

describe("levelFor", () => {
  // Roughly what the content holds per route (November 2026).
  const quickWin = xpTotal({
    lessons: 1,
    actions: 1,
    checkPoints: 15,
    phases: 1,
    weeks: 0,
  });
  const freePart = xpTotal({
    lessons: 16,
    actions: 15,
    checkPoints: 200,
    phases: 4,
    weeks: 3,
  });
  const wholeRoute = xpTotal({
    lessons: 150,
    actions: 140,
    checkPoints: 800,
    phases: 21,
    weeks: 30,
  });

  it("keeps a Quick win on level 1", () => {
    expect(levelFor(quickWin.total).level).toBe(1);
  });
  it("puts the free part of a route around level 4 or 5", () => {
    expect(levelFor(freePart.total).level).toBeGreaterThanOrEqual(4);
    expect(levelFor(freePart.total).level).toBeLessThanOrEqual(6);
  });
  it("puts a whole route around level 20", () => {
    const l = levelFor(wholeRoute.total).level;
    expect(l).toBeGreaterThanOrEqual(18);
    expect(l).toBeLessThanOrEqual(25);
  });
  it("says how far the next level is", () => {
    const l = levelFor(100);
    expect(l).toMatchObject({ level: 1, from: 0, to: 150, toNext: 50 });
    expect(l.percent).toBe(66);
  });
  it("stops at level 100", () => {
    const top = levelFor(10_000_000);
    expect(top).toMatchObject({ level: 100, toNext: null, percent: 100 });
    expect(top.rank.name).toBe("Legend");
    expect(top.nextRank).toBeNull();
  });
});

describe("rankFor", () => {
  it("names bands of levels", () => {
    expect(rankFor(1).name).toBe("Starter");
    expect(rankFor(5).name).toBe("Explorer");
    expect(rankFor(20).name).toBe("Operator");
  });
});
