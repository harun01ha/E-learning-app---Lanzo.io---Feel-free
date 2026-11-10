import { describe, expect, it } from "vitest";

import {
  formatDuration,
  lessonsOf,
  nextLessonSlug,
  percentDone,
} from "./route-math";
import { buildSteps, type RichNode } from "./steps";
import type { RouteNode } from "./types";

const text = (t: string): RichNode => ({
  type: "paragraph",
  children: [{ type: "text", text: t }],
});
const h = (tag: string, t: string): RichNode => ({
  type: "heading",
  tag,
  children: [{ type: "text", text: t }],
});
const rich = (...children: RichNode[]) =>
  ({ blockType: "richText", body: { root: { children } } }) as never;
const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");

describe("buildSteps", () => {
  it("makes one step per heading, keeps tips with their step and ends with the task", () => {
    const steps = buildSteps({
      estMinutes: 20,
      blocks: [
        rich(text("Intro text."), h("h2", "Set up"), text("Do this.")),
        { blockType: "callout", kind: "tip", body: {} } as never,
        rich(h("h2", "Example"), text("Numbers.")),
        {
          blockType: "checklist",
          title: "My sheet",
          items: [{ text: "A" }, { text: "B" }],
        } as never,
        {
          blockType: "assignment",
          title: "Build it",
          proofType: "note",
          instructions: { root: { children: [text("Go.")] } },
        } as never,
      ],
    });
    expect(steps.map((s) => [s.kind, s.title])).toEqual([
      ["intro", "Before you start"],
      ["content", "The basics"],
      ["content", "Set up"],
      ["content", "Example"],
      ["checklist", "My sheet"],
      ["task", "Build it"],
    ]);
    const setUp = steps[2];
    expect(setUp.kind === "content" && setUp.parts.length).toBe(2);
    expect(steps.every((s) => s.minutes >= 1)).toBe(true);
  });

  it("gives each instruction step its own screen", () => {
    const steps = buildSteps({
      estMinutes: 10,
      blocks: [
        { blockType: "instructionStep", title: "Open the site", body: {} },
        { blockType: "instructionStep", title: "Sign up", body: {} },
      ] as never,
    });
    expect(steps.map((s) => s.title)).toEqual([
      "Before you start",
      "Open the site",
      "Sign up",
    ]);
  });

  it("cuts a very long text step into shorter ones", () => {
    const steps = buildSteps({
      estMinutes: 15,
      blocks: [
        rich(
          h("h2", "Long read"),
          ...Array.from({ length: 8 }, () => text(words(80))),
        ),
      ],
    });
    const titles = steps.map((s) => s.title);
    expect(titles[1]).toBe("Long read");
    expect(titles.filter((t) => t === "Long read (continued)").length).toBe(2);
  });
});

const route: RouteNode = {
  slug: "r",
  name: "Route",
  summary: "",
  track: "",
  difficulty: null,
  timeToFirstResult: null,
  budget: null,
  phases: [
    {
      slug: "p1",
      title: "One",
      outcome: "",
      milestone: "M1",
      modules: [
        {
          slug: "m1",
          title: "M",
          lessons: [
            { slug: "a", title: "A", minutes: 10, summary: "" },
            { slug: "b", title: "B", minutes: 20, summary: "" },
          ],
        },
      ],
    },
    {
      slug: "p2",
      title: "Two",
      outcome: "",
      milestone: "M2",
      modules: [
        {
          slug: "m2",
          title: "M",
          lessons: [{ slug: "c", title: "C", minutes: 5, summary: "" }],
        },
      ],
    },
  ],
};

describe("route maths", () => {
  it("numbers lessons in order and marks the last of each phase", () => {
    const all = lessonsOf(route);
    expect(all.map((l) => [l.slug, l.n, l.phaseIndex, l.endsPhase])).toEqual([
      ["a", 1, 0, false],
      ["b", 2, 0, true],
      ["c", 3, 1, true],
    ]);
  });

  it("picks the first lesson not done as the next one", () => {
    expect(nextLessonSlug(["a", "b", "c"], { a: "2026-11-10" })).toBe("b");
    expect(nextLessonSlug(["a"], { a: "2026-11-10" })).toBeNull();
    expect(percentDone(["a", "b", "c"], { a: 1 })).toBe(33);
  });

  it("formats durations simply", () => {
    expect(formatDuration(40)).toBe("40 min");
    expect(formatDuration(95)).toBe("1.5 h");
  });
});
