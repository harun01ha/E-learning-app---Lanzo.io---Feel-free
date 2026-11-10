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

  it("has a lesson file for every lesson in each route outline", () => {
    const slugs = new Set(lessons.map((l) => l.slug));
    const order = lessonOrder(outlines);
    const missing = [...order.keys()].filter((s) => !slugs.has(s));
    expect(missing).toEqual([]);
  });

  it("has the expected number of lessons per route", () => {
    const shared = outlines.filter((o) => !o.route);
    const count = (slug: string) =>
      lessonOrder([
        ...shared,
        ...outlines.filter((o) => o.route?.slug === slug),
      ]).size;
    expect(count("shopify-dropshipping")).toBe(65);
    expect(count("print-on-demand")).toBe(65);
    expect(count("amazon-fba")).toBe(75);
    expect(count("amazon-fbm")).toBe(77);
    expect(count("ugc-creator")).toBe(56);
    expect(count("faceless-youtube")).toBe(79);
    expect(count("amazon-kdp")).toBe(74);
    expect(count("freelancing")).toBe(87);
    expect(count("digital-products-ai")).toBe(86);
  });

  it("gives every lesson a summary, an outcome and a why block", () => {
    const incomplete = lessons
      .filter((l) => !l.summary || !l.outcome || !l.whyItMatters)
      .map((l) => l.slug);
    expect(incomplete).toEqual([]);
  });

  // Step screenshots may still be planned (not taken yet), but an image
  // block always needs its file.
  it("has every image block's file in content/images, so Import drafts can upload it", () => {
    const images = new Set(readdirSync(path.join(contentDir, "images")));
    const missing = lessons.flatMap((l) =>
      l.blocks.flatMap((b) =>
        b.blockType === "image" && !images.has(b.file)
          ? [`${l.slug}: ${b.file}`]
          : [],
      ),
    );
    expect(missing).toEqual([]);
  });
});
