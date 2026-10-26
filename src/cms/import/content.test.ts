import { readdirSync, readFileSync } from "fs";
import path from "path";

import { describe, expect, it } from "vitest";

import { lessonOrder, parseOutline } from "./outline";
import { parseLesson } from "./parse-lesson";

// Checks the real lesson files in content/, so a broken lesson fails CI
// instead of failing later on the admin's Import drafts button.
const contentDir = path.join(process.cwd(), "content");

function listFiles(dir: string, ext: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full, ext);
    return entry.name.endsWith(ext) ? [full] : [];
  });
}

const lessonFiles = listFiles(path.join(contentDir, "lessons"), ".md");
const outlines = [
  ...listFiles(path.join(contentDir, "shared"), ".yaml"),
  ...listFiles(path.join(contentDir, "routes"), ".yaml"),
].map((file) =>
  parseOutline(readFileSync(file, "utf8"), path.relative(contentDir, file)),
);

describe("content folder", () => {
  const lessons = lessonFiles.map((file) =>
    parseLesson(readFileSync(file, "utf8"), path.relative(contentDir, file)),
  );

  it("has lessons with unique slugs", () => {
    const slugs = lessons.map((l) => l.slug);
    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("places every lesson file in a route outline", () => {
    const order = lessonOrder(outlines);
    const unplaced = lessons.map((l) => l.slug).filter((s) => !order.has(s));
    expect(unplaced).toEqual([]);
  });

  it("has a lesson file for every lesson in the dropshipping route", () => {
    const slugs = new Set(lessons.map((l) => l.slug));
    const order = lessonOrder(outlines);
    const missing = [...order.keys()].filter((s) => !slugs.has(s));
    expect(order.size).toBe(65);
    expect(missing).toEqual([]);
  });

  it("gives every lesson a summary, an outcome and a why block", () => {
    const incomplete = lessons
      .filter((l) => !l.summary || !l.outcome || !l.whyItMatters)
      .map((l) => l.slug);
    expect(incomplete).toEqual([]);
  });
});
