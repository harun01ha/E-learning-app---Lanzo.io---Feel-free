import { describe, expect, it } from "vitest";

import { parseOutline } from "./outline";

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
