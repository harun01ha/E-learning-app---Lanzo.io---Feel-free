import { readdir, readFile } from "fs/promises";
import path from "path";

import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from "@payloadcms/richtext-lexical";
import type { CollectionSlug, Payload } from "payload";

import { editorFeatures } from "@/cms/editor";

import { trimTableCells } from "./markdown";
import {
  lessonOrder,
  type OutlineSpec,
  type PhaseSpec,
  parseOutline,
} from "./outline";
import { type LessonSpec, parseLesson } from "./parse-lesson";

/**
 * Loads lessons and outlines from the content/ folder into the CMS.
 *
 * Safe by design: everything is saved as a draft (published versions are
 * never changed) and nothing is ever deleted. Running it twice updates the
 * same documents, found by slug, URL or name.
 */
export type ImportReport = {
  created: string[];
  updated: string[];
  warnings: string[];
};

export async function importContent(
  payload: Payload,
  contentDir: string,
): Promise<ImportReport> {
  const report: ImportReport = { created: [], updated: [], warnings: [] };
  const editorConfig = await editorConfigFactory.fromFeatures({
    config: payload.config,
    features: editorFeatures,
  });
  const toRichText = (markdown?: string) =>
    markdown
      ? convertMarkdownToLexical({
          editorConfig,
          markdown: trimTableCells(markdown),
        })
      : undefined;

  const lessons = new Map<string, LessonSpec>();
  for (const file of await listFiles(path.join(contentDir, "lessons"), ".md")) {
    const spec = parseLesson(
      await readFile(file, "utf8"),
      path.relative(contentDir, file),
    );
    if (lessons.has(spec.slug))
      report.warnings.push(`Duplicate lesson slug "${spec.slug}"`);
    lessons.set(spec.slug, spec);
  }

  const outlines: { file: string; spec: OutlineSpec }[] = [];
  for (const file of [
    ...(await listFiles(path.join(contentDir, "shared"), ".yaml")),
    ...(await listFiles(path.join(contentDir, "routes"), ".yaml")),
  ]) {
    outlines.push({
      file,
      spec: parseOutline(
        await readFile(file, "utf8"),
        path.relative(contentDir, file),
      ),
    });
  }

  // Resources and tools first, so lessons can point at them.
  const resourceIds = new Map<string, number | string>();
  const toolIds = new Map<string, number | string>();
  for (const { spec } of outlines) {
    for (const r of spec.resources) {
      resourceIds.set(
        r.url,
        await upsert(payload, report, "resources", { url: r.url }, r, false),
      );
    }
    for (const t of spec.tools) {
      toolIds.set(
        t.name,
        await upsert(payload, report, "tools", { name: t.name }, t, false),
      );
    }
  }

  // Screenshots already uploaded to Media, found by file name, so a
  // re-import keeps them in their step instead of wiping them.
  const mediaIds = new Map<string, number | string>();
  const wanted = [
    ...new Set(
      [...lessons.values()].flatMap((l) =>
        l.blocks.flatMap((b) =>
          b.blockType === "instructionStep" && b.screenshotFile
            ? [b.screenshotFile]
            : b.blockType === "image"
              ? [b.file]
              : [],
        ),
      ),
    ),
  ];
  if (wanted.length) {
    const found = await payload.find({
      collection: "media",
      where: { filename: { in: wanted } },
      limit: wanted.length,
      pagination: false,
      depth: 0,
    });
    for (const m of found.docs) if (m.filename) mediaIds.set(m.filename, m.id);
  }

  // Lessons.
  const order = lessonOrder(outlines.map((o) => o.spec));
  const lessonIds = new Map<string, number | string>();
  for (const spec of lessons.values()) {
    const blocks = spec.blocks.flatMap((b): Record<string, unknown>[] => {
      switch (b.blockType) {
        case "richText":
          return [{ blockType: "richText", body: toRichText(b.body) }];
        case "instructionStep": {
          const { screenshotFile, ...step } = b;
          const image = screenshotFile && mediaIds.get(screenshotFile);
          return [
            image
              ? {
                  ...step,
                  body: toRichText(b.body),
                  image,
                  needsScreenshot: false,
                }
              : { ...step, body: toRichText(b.body) },
          ];
        }
        case "image": {
          const image = mediaIds.get(b.file);
          if (!image) {
            report.warnings.push(
              `Lesson "${spec.slug}": image ${b.file} is not in Media yet, skipped`,
            );
            return [];
          }
          return [
            {
              blockType: "image",
              image,
              ...(b.caption ? { caption: b.caption } : {}),
            },
          ];
        }
        case "callout":
          return [{ ...b, body: toRichText(b.body) }];
        case "assignment":
          return [{ ...b, instructions: toRichText(b.instructions) }];
        case "checklist":
          return [b];
        case "resource": {
          const id = resourceIds.get(b.url);
          if (!id) {
            report.warnings.push(
              `Lesson "${spec.slug}": resource ${b.url} is not listed in an outline, skipped`,
            );
            return [];
          }
          return [{ blockType: "resource", resource: id, why: b.why || "-" }];
        }
        case "tool": {
          const id = toolIds.get(b.name);
          if (!id) {
            report.warnings.push(
              `Lesson "${spec.slug}": tool "${b.name}" is not listed in an outline, skipped`,
            );
            return [];
          }
          return [{ blockType: "tool", tool: id, note: b.note }];
        }
      }
    });
    const data = {
      title: spec.title,
      slug: spec.slug,
      order: order.get(spec.slug),
      summary: spec.summary,
      outcome: spec.outcome,
      whyItMatters: toRichText(spec.whyItMatters),
      blocks,
      estMinutes: spec.estMinutes,
      difficulty: spec.difficulty,
      estCostText: spec.estCostText,
      accessTier: spec.accessTier,
      reviewDueAt: spec.reviewDueAt,
      verifyNotes: spec.verifyNotes,
      sources: spec.sources,
    };
    lessonIds.set(
      spec.slug,
      await upsert(payload, report, "lessons", { slug: spec.slug }, data, true),
    );
  }

  // Phases and modules, then routes and roadmaps.
  const phaseIds = new Map<string, number | string>();
  const definedPhases: PhaseSpec[] = outlines.flatMap(({ spec }) =>
    spec.phases.filter((p): p is PhaseSpec => !("ref" in p)),
  );
  for (const phase of definedPhases) {
    const moduleIds: (number | string)[] = [];
    for (const mod of phase.modules) {
      const ids = mod.lessons.flatMap((slug) => {
        const id = lessonIds.get(slug);
        if (!id)
          report.warnings.push(
            `Module "${mod.slug}": lesson "${slug}" has no file yet`,
          );
        return id ? [id] : [];
      });
      moduleIds.push(
        await upsert(
          payload,
          report,
          "modules",
          { slug: mod.slug },
          {
            slug: mod.slug,
            title: mod.title,
            outcome: mod.outcome,
            lessons: ids,
          },
          true,
        ),
      );
    }
    phaseIds.set(
      phase.slug,
      await upsert(
        payload,
        report,
        "phases",
        { slug: phase.slug },
        {
          slug: phase.slug,
          title: phase.title,
          outcome: phase.outcome,
          accessTier: phase.accessTier,
          milestone: phase.milestone,
          modules: moduleIds,
        },
        true,
      ),
    );
  }

  for (const { spec } of outlines) {
    if (!spec.route) continue;
    const trackId = await upsert(
      payload,
      report,
      "categories",
      { slug: spec.route.track.slug },
      {
        slug: spec.route.track.slug,
        name: spec.route.track.name,
      },
      false,
    );
    const routeId = await upsert(
      payload,
      report,
      "business-models",
      { slug: spec.route.slug },
      {
        slug: spec.route.slug,
        name: spec.route.name,
        category: trackId,
        summary: spec.route.summary,
      },
      true,
    );
    if (!spec.roadmap) continue;
    const phases = spec.phases.flatMap((p) => {
      const slug = "ref" in p ? p.ref : p.slug;
      const id = phaseIds.get(slug);
      if (!id)
        report.warnings.push(
          `Roadmap "${spec.roadmap?.title}": phase "${slug}" not found`,
        );
      return id ? [id] : [];
    });
    await upsert(
      payload,
      report,
      "roadmaps",
      { businessModel: routeId, version: spec.roadmap.version ?? 1 },
      {
        title: spec.roadmap.title,
        businessModel: routeId,
        version: spec.roadmap.version ?? 1,
        phases,
      },
      true,
    );
  }

  return report;
}

async function upsert(
  payload: Payload,
  report: ImportReport,
  collection: CollectionSlug,
  match: Record<string, unknown>,
  data: Record<string, unknown>,
  drafts: boolean,
): Promise<number | string> {
  const where = Object.fromEntries(
    Object.entries(match).map(([key, value]) => [key, { equals: value }]),
  );
  const existing = await payload.find({
    collection,
    where,
    limit: 1,
    draft: drafts,
    depth: 0,
  });
  const label = `${collection}: ${String(data.title ?? data.name ?? data.slug ?? Object.values(match)[0])}`;
  const doc = existing.docs[0];
  if (doc) {
    await payload.update({
      collection,
      id: doc.id,
      data: data as never,
      ...(drafts ? { draft: true } : {}),
    });
    report.updated.push(label);
    return doc.id;
  }
  const created = await payload.create({
    collection,
    data: (drafts ? { ...data, _status: "draft" } : data) as never,
    ...(drafts ? { draft: true } : {}),
  });
  report.created.push(label);
  return created.id;
}

async function listFiles(dir: string, ext: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, {
      withFileTypes: true,
      recursive: true,
    });
    return entries
      .filter((e) => e.isFile() && e.name.endsWith(ext))
      .map((e) => path.join(e.parentPath, e.name))
      .sort();
  } catch {
    return [];
  }
}
