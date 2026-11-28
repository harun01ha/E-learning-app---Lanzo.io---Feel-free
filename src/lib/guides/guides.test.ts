import { describe, expect, it, vi } from "vitest";

import { showcaseRoutes } from "@/components/preorder/routes";

import { loadGuides, totalLessons } from "./guides";
import { llmsTxt } from "./llms";

vi.mock("next/cache", () => ({ cacheLife: () => {} }));

describe("public route guides", () => {
  it("has a guide with lessons for every route on the home page", async () => {
    const guides = await loadGuides();
    expect(guides.map((g) => g.slug)).toEqual(
      showcaseRoutes.map((r) => r.slug),
    );
    for (const g of guides) {
      expect(g.phases.length).toBeGreaterThan(5);
      expect(g.lessons).toBeGreaterThan(50);
      expect(g.freeLessons).toBeGreaterThan(0);
      expect(g.freeLessons).toBeLessThan(g.lessons);
      expect(g.phases[0].free).toBe(true);
    }
  });

  it("writes llms.txt with every route and real prices", async () => {
    const guides = await loadGuides();
    const text = llmsTxt(guides, "https://lanzo.io");
    expect(text.startsWith("# Lanzo\n\n> ")).toBe(true);
    for (const g of guides)
      expect(text).toContain(`https://lanzo.io/guides/${g.slug}`);
    expect(text).toContain("$29.99/month");
    expect(totalLessons(guides)).toBeGreaterThan(900);
    expect(totalLessons(guides)).toBeLessThan(1000);
    expect(text).toContain("llms-full.txt");
    const full = llmsTxt(guides, "https://lanzo.io", true);
    expect(full.length).toBeGreaterThan(text.length * 5);
  });
});

describe("free lessons on the website", () => {
  it("lists only lessons from free phases, numbered in order", async () => {
    const { freeLessons } = await import("./guides");
    for (const g of await loadGuides()) {
      const list = freeLessons(g);
      expect(list.length).toBe(g.freeLessons);
      expect(list.map((l) => l.n)).toEqual(list.map((_, i) => i + 1));
      const premium = new Set(
        g.phases
          .filter((p) => !p.free)
          .flatMap((p) => p.lessons.map((l) => l.slug)),
      );
      for (const l of list) expect(premium.has(l.slug)).toBe(false);
    }
  });
});
