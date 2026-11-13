import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  CUES,
  HAPTICS,
  MOMENTS,
  type Moment,
  POSES,
  completionCue,
  completionMoment,
  isWelcomeBack,
  pickLine,
  poseSrc,
} from "./mascot";

const pub = path.join(process.cwd(), "public");

describe("shark assets", () => {
  it("has an image for every pose", () => {
    for (const pose of POSES)
      expect(existsSync(path.join(pub, poseSrc(pose))), pose).toBe(true);
  });

  it("has a sound file and a vibration for every cue", () => {
    for (const cue of CUES) {
      expect(existsSync(path.join(pub, "sounds", `${cue}.mp3`)), cue).toBe(
        true,
      );
      expect(HAPTICS[cue]).toBeDefined();
    }
  });
});

describe("shark lines", () => {
  const all = Object.entries(MOMENTS).flatMap(([m, s]) =>
    s.lines.map((l) => [m, l] as const),
  );

  it("every moment has at least one short line", () => {
    for (const [moment, spec] of Object.entries(MOMENTS)) {
      expect(spec.lines.length, moment).toBeGreaterThan(0);
      for (const l of spec.lines) expect(l.length, l).toBeLessThanOrEqual(90);
    }
  });

  it("never talks about money, income or getting rich", () => {
    const banned =
      /\$|€|\b(money|cash|rich|income|profits?|earnings?|earn|guaranteed?|passive|millionaire|quick)\b/i;
    for (const [moment, line] of all)
      expect(banned.test(line), `${moment}: ${line}`).toBe(false);
  });

  it("gives the same line for the same seed and steps through on tap", () => {
    const a = pickLine("action", "lesson-a");
    expect(pickLine("action", "lesson-a")).toBe(a);
    const seen = new Set(
      MOMENTS.action.lines.map((_, i) => pickLine("action", "lesson-a", i)),
    );
    expect(seen.size).toBe(MOMENTS.action.lines.length);
  });
});

describe("welcome back", () => {
  it("only after a quiet week, and never on a first visit", () => {
    expect(isWelcomeBack(null, "2026-11-13")).toBe(false);
    expect(isWelcomeBack("2026-11-12", "2026-11-13")).toBe(false);
    expect(isWelcomeBack("2026-11-07", "2026-11-13")).toBe(false);
    expect(isWelcomeBack("2026-11-06", "2026-11-13")).toBe(true);
    expect(isWelcomeBack("2026-10-01", "2026-11-13")).toBe(true);
  });
});

describe("lesson finish moment", () => {
  const base = {
    actionOpen: false,
    milestone: false,
    routeEnd: false,
    pack: false,
  };
  const cases: [Partial<typeof base>, Moment][] = [
    [{}, "lesson-done"],
    [{ pack: true }, "pack"],
    [{ milestone: true, pack: true }, "milestone"],
    [{ milestone: true, routeEnd: true }, "route-done"],
    [{ actionOpen: true, milestone: true, pack: true }, "action-open"],
  ];
  it.each(cases)("%o shows %s", (o, moment) => {
    expect(completionMoment({ ...base, ...o })).toBe(moment);
  });

  it("plays a quiet tick while the action is still open", () => {
    expect(completionCue("action-open")).toBe("tick");
    expect(completionCue("pack")).toBe("unlock");
    expect(completionCue("milestone")).toBe("milestone");
  });
});
