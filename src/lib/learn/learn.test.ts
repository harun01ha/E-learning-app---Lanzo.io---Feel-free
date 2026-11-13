import { describe, expect, it } from "vitest";

import {
  formatDuration,
  lessonHref,
  lessonsOf,
  nextLessonSlug,
  percentDone,
  startHref,
} from "./route-math";
import { buildSteps, type RichNode } from "./steps";
import { tableLayout } from "./table-layout";
import type { RouteNode, RouteOutline } from "./types";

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
  intro: [],
  phases: [
    {
      slug: "p1",
      title: "One",
      outcome: "",
      milestone: "M1",
      free: true,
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
      free: false,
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

describe("switching routes", () => {
  const outline = (slug: string, ...phases: string[][]): RouteOutline => ({
    slug,
    name: slug,
    phases: phases.map((lessons, i) => ({
      title: `P${i + 1}`,
      outcome: "",
      milestone: "",
      free: true,
      lessons: lessons.map((l) => ({ slug: l, title: l, minutes: 5 })),
    })),
  });
  const setup = outline("start-here", ["s1", "s2"]);
  const pod = outline("print-on-demand", ["p1", "p2"], ["p3"]);
  const kdp = outline("amazon-kdp", ["k1"], ["k2", "k3"]);
  const day = "2026-11-12";

  it("sends a new learner to setup first, whatever the route", () => {
    expect(startHref(pod, setup, {})).toBe(lessonHref("start-here", "s1"));
    expect(startHref(kdp, setup, { s1: day })).toBe(
      lessonHref("start-here", "s2"),
    );
  });

  it("keeps each route's place when the learner switches and comes back", () => {
    const done = { s1: day, s2: day, p1: day, p2: day };
    // Switch to KDP: setup is not repeated, KDP starts at its first lesson.
    expect(startHref(kdp, setup, done)).toBe(lessonHref("amazon-kdp", "k1"));
    // Some KDP work, then back to print on demand: it resumes where it was.
    const later = { ...done, k1: day };
    expect(startHref(pod, setup, later)).toBe(
      lessonHref("print-on-demand", "p3"),
    );
    expect(startHref(kdp, setup, later)).toBe(lessonHref("amazon-kdp", "k2"));
  });

  it("counts a lesson shared by two routes as done in both", () => {
    const fba = outline("amazon-fba", ["shared-1", "fba-1"]);
    const fbm = outline("amazon-fbm", ["shared-1", "fbm-1"]);
    const done = { s1: day, s2: day, "shared-1": day };
    expect(startHref(fba, setup, done)).toBe(lessonHref("amazon-fba", "fba-1"));
    expect(startHref(fbm, setup, done)).toBe(lessonHref("amazon-fbm", "fbm-1"));
  });

  it("has nowhere to start once a route is finished", () => {
    const done = Object.fromEntries(
      ["s1", "s2", "p1", "p2", "p3"].map((s) => [s, day]),
    );
    expect(startHref(pod, setup, done)).toBeNull();
  });
});

describe("tableLayout", () => {
  it("turns an explanation table into cards", () => {
    expect(
      tableLayout([
        ["Section", "What it's for", "When you'll use it"],
        ["Dashboard", "Summary of your latest video", "Every visit"],
        ["Content", "All your videos and Shorts", "Every upload"],
      ]),
    ).toBe("cards");
  });

  it("keeps money, spreadsheets and fill-in worksheets as tables", () => {
    expect(
      tableLayout([
        ["Item", "Example (US store)"],
        ["Selling price (B)", "$39.99"],
        ["Product cost (E)", "$9.00"],
      ]),
    ).toBe("table");
    expect(
      tableLayout([
        ["Column", "What goes in it"],
        ["A. Product", "Its name"],
        ["B. Selling price", "What the customer pays"],
      ]),
    ).toBe("table");
    expect(
      tableLayout([
        ["Item", "Your number"],
        ["Total spend", ""],
        ["Orders from ads", ""],
      ]),
    ).toBe("table");
  });

  it("keeps wide tables and tables with one row", () => {
    expect(
      tableLayout([
        ["A", "B", "C", "D", "E"],
        ["a", "b", "c", "d", "e"],
        ["a", "b", "c", "d", "e"],
      ]),
    ).toBe("table");
    expect(
      tableLayout([
        ["Term", "Meaning"],
        ["SKU", "A product code"],
      ]),
    ).toBe("table");
  });
});
