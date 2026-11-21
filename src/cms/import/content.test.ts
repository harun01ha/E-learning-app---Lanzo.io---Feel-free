import { readdirSync, readFileSync } from "fs";
import path from "path";

import { describe, expect, it } from "vitest";

import {
  lessonOrder,
  parseOutline,
  type PhaseSpec,
  usedContent,
} from "./outline";
import { parsePack } from "./packs";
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

  it("fills every field that publishing requires", () => {
    // Drafts skip these checks, so an empty one only fails on publish.
    const empty = lessons.flatMap((l) =>
      l.blocks.flatMap((b) => {
        const fields: Record<string, string[]> = {
          callout: ["body"],
          assignment: ["title", "instructions"],
          richText: ["body"],
        };
        const bad = (fields[b.blockType] ?? []).filter(
          (k) => !String((b as Record<string, unknown>)[k] ?? "").trim(),
        );
        return bad.length
          ? [`${l.slug}: ${b.blockType} ${bad.join(", ")}`]
          : [];
      }),
    );
    expect(empty).toEqual([]);
  });

  it("publishes every lesson file through some route", () => {
    // "Import and publish" only publishes what a roadmap uses.
    const used = usedContent(outlines);
    expect(lessons.filter((l) => !used.lessons.has(l.slug))).toEqual([]);
    expect(used.lessons.size).toBe(948);
  });

  it("has the expected number of lessons per route", () => {
    const shared = outlines.filter((o) => !o.route);
    const count = (slug: string) =>
      lessonOrder([
        ...shared,
        ...outlines.filter((o) => o.route?.slug === slug),
      ]).size;
    expect(count("shopify-dropshipping")).toBe(151);
    expect(count("print-on-demand")).toBe(143);
    expect(count("amazon-fba")).toBe(164);
    expect(count("amazon-fbm")).toBe(168);
    expect(count("ugc-creator")).toBe(121);
    expect(count("faceless-youtube")).toBe(138);
    expect(count("amazon-kdp")).toBe(155);
    expect(count("freelancing")).toBe(151);
    expect(count("digital-products-ai")).toBe(162);
  });

  // Freemium plan (docs/decisions.md, 2026-11-12 and 2026-11-17): every route
  // opens with its free Quick win, the free part is one unbroken run that ends
  // with the ground rules page, and a lesson's tier matches its phase's tier.
  it("opens with a free quick win, and keeps lesson tiers in line with their phase", () => {
    const shared = new Map(
      outlines
        .filter((o) => !o.route)
        .flatMap((o) => o.phases)
        .filter((p) => !("ref" in p))
        .map((p) => [(p as PhaseSpec).slug, p as PhaseSpec]),
    );
    const tierOf = new Map(lessons.map((l) => [l.slug, l.accessTier]));
    const mismatched: string[] = [];
    for (const o of outlines.filter((x) => x.route)) {
      const phases = o.phases.map((e) => ("ref" in e ? shared.get(e.ref)! : e));
      expect(phases[0].slug).toBe(`${o.route!.slug}-quick-win`);
      expect(phases[0].accessTier).toBe("free");
      // Free phases come first, then the lock: no free phase after a paid one.
      const lock = phases.findIndex((p) => p.accessTier !== "free");
      expect(lock).toBeGreaterThan(1);
      expect(
        phases.slice(lock).every((p) => p.accessTier === "premium"),
        `${o.route!.slug}: a free phase sits behind the lock`,
      ).toBe(true);
      // The do's and don'ts are the last free lesson.
      const lastFree = phases[lock - 1].modules.flatMap((m) => m.lessons);
      expect(lastFree.at(-1)).toBe("ground-rules");
      for (const p of phases)
        for (const slug of p.modules.flatMap((m) => m.lessons))
          if (tierOf.get(slug) !== p.accessTier) mismatched.push(slug);
    }
    expect(mismatched).toEqual([]);
  });

  // Learn by doing (2026-11-13): every free lesson ends with quick checks,
  // so a learner tries the checks before deciding to upgrade.
  it("has quick checks in every free lesson", () => {
    const missing = lessons
      .filter(
        (l) =>
          l.accessTier === "free" &&
          !l.blocks.some((b) => b.blockType === "knowledgeCheck"),
      )
      .map((l) => l.slug);
    expect(missing).toEqual([]);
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

  // The lesson screen finds a lesson by slug and offers the one after it.
  // A slug twice in a route would send the learner back to the earlier
  // copy (stuck in a loop), and a missing shared phase would leave a gap.
  it("gives every route one clear path: each lesson leads to the next, with no repeats or gaps", () => {
    const shared = new Map(
      outlines
        .filter((o) => !o.route)
        .flatMap((o) => o.phases)
        .filter((p): p is PhaseSpec => !("ref" in p))
        .map((p) => [p.slug, p]),
    );
    for (const o of outlines.filter((x) => x.route)) {
      const phases = o.phases.map((p) => ("ref" in p ? shared.get(p.ref) : p));
      expect(
        phases,
        `${o.route!.slug}: a shared phase is missing`,
      ).not.toContain(undefined);
      const slugs = phases.flatMap((p) => p!.modules.flatMap((m) => m.lessons));
      const repeats = slugs.filter((s, i) => slugs.indexOf(s) !== i);
      expect(repeats, `${o.route!.slug} repeats lessons`).toEqual([]);
      expect(
        phases.every((p) => p!.modules.some((m) => m.lessons.length)),
      ).toBe(true);
      // Walk the route the way a learner does.
      const done: Record<string, string> = {};
      for (const slug of slugs) {
        expect(slugs.find((s) => !done[s])).toBe(slug);
        done[slug] = "2026-11-12";
      }
      expect(slugs.find((s) => !done[s])).toBeUndefined();
    }
  });

  // Reward packs: each opens when a learner confirms a real action, so the
  // lesson must exist and have one, and every file must be in the repo.
  it("has reward packs that point at a real lesson action and real files", () => {
    const packDir = path.join(contentDir, "packs");
    const packs = listFiles(packDir, ".yaml").map((f) =>
      parsePack(readFileSync(f, "utf8"), path.relative(contentDir, f)),
    );
    const files = new Set(readdirSync(path.join(packDir, "files")));
    const bySlug = new Map(lessons.map((l) => [l.slug, l]));
    const problems: string[] = [];
    for (const p of packs) {
      const lesson = bySlug.get(p.unlockedBy);
      if (!lesson) problems.push(`${p.slug}: no lesson ${p.unlockedBy}`);
      else if (!lesson.blocks.some((b) => b.blockType === "assignment"))
        problems.push(`${p.slug}: ${p.unlockedBy} has no action to confirm`);
      for (const i of p.items)
        if (!files.has(i.file)) problems.push(`${p.slug}: missing ${i.file}`);
    }
    expect(problems).toEqual([]);
    expect(new Set(packs.map((p) => p.slug)).size).toBe(packs.length);
    // Every route has a starter pack for its Quick win.
    const routes = outlines.flatMap((o) => (o.route ? [o.route.slug] : []));
    const withPack = new Set(packs.map((p) => p.route));
    expect(routes.filter((r) => !withPack.has(r))).toEqual([]);
  });

  it("gives every route a short intro: 3 points, each under 200 characters", () => {
    const bad = outlines.flatMap((o) =>
      o.route &&
      (o.route.intro?.length !== 3 ||
        o.route.intro.some((p) => !p.title || !p.text || p.text.length > 200))
        ? [o.route.slug]
        : [],
    );
    expect(bad).toEqual([]);
  });

  it("has no route that still starts with the old setup", () => {
    const old = outlines.flatMap((o) =>
      o.route && o.phases.some((p) => "ref" in p && p.ref === "start-here")
        ? [o.route.slug]
        : [],
    );
    expect(old).toEqual([]);
  });
});
