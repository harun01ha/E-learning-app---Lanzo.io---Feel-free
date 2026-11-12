import { describe, expect, it } from "vitest";

import { lessonOrder, parseOutline } from "./outline";

describe("parseOutline", () => {
  it("reads phases, shared references, resources and tools", () => {
    const spec = parseOutline(`
route: { slug: r, name: Route, track: { slug: t, name: Track } }
roadmap: { title: Route }
phases:
  - ref: start-here
  - slug: p1
    title: Phase 1
    accessTier: premium
    milestone: { title: Done }
    modules:
      - { slug: m1, title: Module 1, lessons: [a, b] }
resources:
  - { title: Video, url: "https://example.com", kind: video }
tools:
  - { name: Shopify, url: "https://www.shopify.com" }
`);
    expect(spec.phases[0]).toEqual({ ref: "start-here" });
    expect(spec.phases[1]).toMatchObject({
      slug: "p1",
      accessTier: "premium",
      milestone: { title: "Done" },
      modules: [{ slug: "m1", lessons: ["a", "b"] }],
    });
    expect(spec.resources).toHaveLength(1);
    expect(spec.tools[0].name).toBe("Shopify");
  });

  it("requires a milestone for every phase", () => {
    expect(() =>
      parseOutline("phases:\n  - { slug: p, title: P, modules: [] }"),
    ).toThrow(/milestone/);
  });
});

describe("lessonOrder", () => {
  it("numbers lessons by phase and position, including shared phases, with setup as phase 00", () => {
    const shared = parseOutline(`
phases:
  - slug: start-here
    title: Start here
    milestone: { title: Ready }
    modules:
      - { slug: s, title: S, lessons: [intro, money] }
`);
    const route = parseOutline(`
route: { slug: r, name: Route, track: { slug: t, name: Track } }
phases:
  - ref: start-here
  - slug: p2
    title: Phase 2
    milestone: { title: Done }
    modules:
      - { slug: m1, title: M1, lessons: [a] }
      - { slug: m2, title: M2, lessons: [b] }
`);
    const order = lessonOrder([shared, route]);
    expect(Object.fromEntries(order)).toEqual({
      intro: "00.01",
      money: "00.02",
      a: "01.01",
      b: "01.02",
    });
  });
});
