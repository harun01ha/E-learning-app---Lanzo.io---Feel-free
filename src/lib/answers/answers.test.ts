import { describe, expect, it, vi } from "vitest";

import { showcaseRoutes } from "@/components/preorder/routes";

import { loadAnswers, parseAnswer } from "./answers";
import { parseBlocks } from "./markdown";
import { plain } from "./plain";

vi.mock("next/cache", () => ({ cacheLife: () => {} }));

describe("answer pages", () => {
  it("loads every answer file with a unique slug and a known route", async () => {
    const answers = await loadAnswers();
    expect(answers.length).toBeGreaterThanOrEqual(6);
    const slugs = answers.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const routes = showcaseRoutes.map((r) => r.slug);
    for (const a of answers) {
      expect(a.slug).toMatch(/^[a-z0-9-]+$/);
      if (a.route) expect(routes).toContain(a.route);
      expect(a.body.length).toBeGreaterThan(500);
      expect(a.short.length).toBeLessThan(600);
      expect(a.body).not.toMatch(/guaranteed income|get rich/i);
    }
  });

  it("rejects a file without front matter or a question", () => {
    expect(() => parseAnswer("no front matter")).toThrow(/front matter/);
    expect(() =>
      parseAnswer(
        "---\nslug: x\nshort: a\ndescription: b\ntopic: c\npublished: 2026-11-28\nupdated: 2026-11-28\n---\nBody",
      ),
    ).toThrow(/question/);
  });

  it("parses headings, lists and tables, and strips inline marks", () => {
    const blocks = parseBlocks(
      "## Title\n\nText **bold**.\n\n- one\n- two\n\n| A | B |\n| --- | --- |\n| 1 | 2 |",
    );
    expect(blocks.map((b) => b.kind)).toEqual(["h2", "p", "ul", "table"]);
    expect(plain("See **this** [guide](/guides/x).")).toBe("See this guide.");
  });
});
