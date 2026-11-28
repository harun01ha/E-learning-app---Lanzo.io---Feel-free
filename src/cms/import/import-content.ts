import { readdir, readFile } from "fs/promises";
import path from "path";

import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from "@payloadcms/richtext-lexical";
import { type CollectionSlug, type Payload, ValidationError } from "payload";

import { editorFeatures } from "@/cms/editor";

import { trimTableCells } from "./markdown";
import {
  lessonOrder,
  type OutlineSpec,
  type PhaseSpec,
  parseOutline,
  usedContent,
} from "./outline";
import { type PackSpec, parsePack } from "./packs";
import { type LessonSpec, parseLesson } from "./parse-lesson";
import {
  TRANSLATED_LOCALES,
  type TranslatedLocale,
  TRANSLATIONS_DIR,
  translationProblems,
} from "./translations";

/**
 * Loads lessons and outlines from the content/ folder into the CMS.
 *
 * By default everything is saved as a draft (published versions are never
 * changed). With `publish`, the content that a route's roadmap uses is
 * published too, so new phases and lessons show in the app; lesson files no
 * route uses stay drafts. Nothing is ever deleted. Running it twice updates
 * the same documents, found by slug, URL or name.
 */
export type ImportReport = {
  created: string[];
  updated: string[];
  warnings: string[];
};

const MAX_UPLOADS_PER_RUN = 20;
/** Stop publishing lessons after this long, well inside the 300 s limit. */
const PUBLISH_TIME_BUDGET_MS = 200_000;
/** Lessons published this recently are skipped when a run continues. */
const RECENT_PUBLISH_MS = 2 * 60 * 60 * 1000;
const REPO_SOURCE = "Repository: content/";
/** Repo folders that Import drafts uploads to Media, by kind of file. */
const IMAGE_DIR = "images";
const PACK_DIR = "packs/files";
const repoSource = (dir: string, file: string) =>
  `${REPO_SOURCE}${dir}/${file}`;

function mimeType(file: string): string {
  const ext = path.extname(file).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".csv") return "text/csv";
  if (ext === ".xlsx")
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  if (ext === ".docx")
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  return "image/png";
}

/** How a document is saved: as is (no drafts), as a draft, or published. */
type SaveMode = "plain" | "draft" | "publish";

export async function importContent(
  payload: Payload,
  contentDir: string,
  options: { publish?: boolean } = {},
): Promise<ImportReport> {
  const started = Date.now();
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

  const used = usedContent(outlines.map((o) => o.spec));
  const saveAs = (isUsed: boolean): SaveMode =>
    options.publish && isUsed ? "publish" : "draft";

  const packs: PackSpec[] = [];
  for (const file of await listFiles(path.join(contentDir, "packs"), ".yaml"))
    packs.push(
      parsePack(await readFile(file, "utf8"), path.relative(contentDir, file)),
    );

  // Translations: copies of the English files under translations/<lang>/
  // (content/translations/README.md). A broken one is skipped with a
  // warning, so that lesson shows in English.
  const tr = await loadTranslations(contentDir, lessons, report);

  // Resources and tools first, so lessons can point at them.
  const resourceIds = new Map<string, number | string>();
  const toolIds = new Map<string, number | string>();
  for (const { spec } of outlines) {
    for (const r of spec.resources) {
      resourceIds.set(
        r.url,
        await upsert(payload, report, "resources", { url: r.url }, r, "plain"),
      );
    }
    for (const t of spec.tools) {
      toolIds.set(
        t.name,
        await upsert(payload, report, "tools", { name: t.name }, t, "plain"),
      );
    }
  }

  // Alt text for each image: its caption, or the title of its step.
  const altTexts = new Map<string, string>();
  for (const l of lessons.values())
    for (const b of l.blocks) {
      if (b.blockType === "image" && b.caption)
        altTexts.set(b.file, b.caption.trim());
      if (b.blockType === "instructionStep" && b.screenshotFile && b.title)
        altTexts.set(b.screenshotFile, b.title);
    }
  for (const pack of packs)
    for (const item of pack.items) altTexts.set(item.file, item.title);

  // Screenshots already uploaded to Media, found by file name, so a
  // re-import keeps them in their step instead of wiping them.
  const mediaIds = new Map<string, number | string>();
  const images = [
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
  const packFiles = [
    ...new Set(packs.flatMap((p) => p.items.map((i) => i.file))),
  ];
  // The repo folder each wanted file comes from.
  const dirOf = new Map<string, string>([
    ...images.map((f): [string, string] => [f, IMAGE_DIR]),
    ...packFiles.map((f): [string, string] => [f, PACK_DIR]),
  ]);
  const wanted = [...dirOf.keys()];
  if (wanted.length) {
    // Blob storage adds a random suffix to stored file names, so files
    // uploaded by this import are found by their "source" note instead.
    const found = await payload.find({
      collection: "media",
      where: {
        or: [
          { filename: { in: wanted } },
          {
            source: {
              in: wanted.map((f) => repoSource(dirOf.get(f)!, f)),
            },
          },
        ],
      },
      pagination: false,
      depth: 0,
    });
    for (const m of found.docs) {
      const fromRepo = m.source?.startsWith(REPO_SOURCE)
        ? path.basename(m.source)
        : undefined;
      if (fromRepo && wanted.includes(fromRepo)) mediaIds.set(fromRepo, m.id);
      else if (m.filename && !mediaIds.has(m.filename))
        mediaIds.set(m.filename, m.id);
    }
  }

  // Images (content/images) and pack files (content/packs/files) that are
  // in the repo but not in Media yet are uploaded here, so nobody has to
  // upload them by hand. Captions and item titles become the alt text. A
  // few per click keeps each import well inside the server's time limit;
  // clicking again continues where it stopped.
  const inRepo = new Set<string>();
  for (const dir of [IMAGE_DIR, PACK_DIR])
    for (const f of await readdir(path.join(contentDir, dir)).catch(() => []))
      if (dirOf.get(f) === dir) inRepo.add(f);
  const toUpload = wanted.filter(
    (file) => !mediaIds.has(file) && inRepo.has(file),
  );
  for (const [i, file] of toUpload.entries()) {
    if (i >= MAX_UPLOADS_PER_RUN) {
      report.warnings.push(
        `${toUpload.length - i} files still to upload: click Import drafts again`,
      );
      break;
    }
    const dir = dirOf.get(file)!;
    const data = await readFile(path.join(contentDir, dir, file));
    const doc = await payload.create({
      collection: "media",
      data: {
        alt: altTexts.get(file) ?? file,
        rights: "own_screenshot",
        source: repoSource(dir, file),
      },
      file: { data, mimetype: mimeType(file), name: file, size: data.length },
    });
    mediaIds.set(file, doc.id);
    report.created.push(`media: ${file}`);
  }

  // Lessons. Publishing all of them can take longer than one server call
  // allows, so a publish run stops after a time budget and the next click
  // skips lessons it published in the last two hours.
  const order = lessonOrder(outlines.map((o) => o.spec));
  const lessonIds = new Map<string, number | string>();
  const recentlyPublished = new Map<string, number | string>();
  if (options.publish) {
    const { docs } = await payload.find({
      collection: "lessons",
      where: {
        _status: { equals: "published" },
        updatedAt: {
          greater_than: new Date(Date.now() - RECENT_PUBLISH_MS).toISOString(),
        },
      },
      select: { slug: true },
      depth: 0,
      pagination: false,
      limit: 0,
    });
    for (const d of docs) if (d.slug) recentlyPublished.set(d.slug, d.id);
  }
  for (const spec of lessons.values()) {
    const recentId = recentlyPublished.get(spec.slug);
    if (recentId !== undefined && used.lessons.has(spec.slug)) {
      lessonIds.set(spec.slug, recentId);
      continue;
    }
    if (options.publish && Date.now() - started > PUBLISH_TIME_BUDGET_MS) {
      const left = lessons.size - lessonIds.size;
      report.warnings.push(
        `Stopped to stay inside the time limit, ${left} lessons still to publish: click Import and publish again to continue`,
      );
      return report;
    }
    const blocksOf = (spec: LessonSpec) =>
      spec.blocks.flatMap((b): Record<string, unknown>[] => {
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
          case "knowledgeCheck":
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
    const blocks = blocksOf(spec);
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
      await upsert(
        payload,
        report,
        "lessons",
        { slug: spec.slug },
        data,
        saveAs(used.lessons.has(spec.slug)),
        TRANSLATED_LOCALES.flatMap((locale) => {
          const t = tr[locale].lessons.get(spec.slug);
          return t
            ? [
                {
                  locale,
                  data: {
                    title: t.title,
                    summary: t.summary,
                    outcome: t.outcome,
                    whyItMatters: toRichText(t.whyItMatters),
                    blocks: blocksOf(t),
                    estCostText: t.estCostText,
                  },
                },
              ]
            : [];
        }),
      ),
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
          saveAs(used.modules.has(mod.slug)),
          translated(tr, (o) => {
            const m = o.modules.get(mod.slug);
            return m && { title: m.title, outcome: m.outcome };
          }),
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
        saveAs(used.phases.has(phase.slug)),
        translated(tr, (o) => {
          const p = o.phases.get(phase.slug);
          return (
            p && {
              title: p.title,
              outcome: p.outcome,
              milestone: p.milestone,
            }
          );
        }),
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
      "plain",
      translated(tr, (o) => {
        const name = o.tracks.get(spec.route!.track.slug);
        return name && { name };
      }),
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
        ...(spec.route.intro ? { intro: spec.route.intro } : {}),
      },
      saveAs(Boolean(spec.roadmap)),
      translated(tr, (o) => {
        const r = o.routes.get(spec.route!.slug);
        return (
          r && {
            name: r.name,
            summary: r.summary,
            ...(r.intro ? { intro: r.intro } : {}),
          }
        );
      }),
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
      saveAs(true),
      translated(tr, (o) => {
        const title = o.roadmaps.get(spec.route!.slug);
        return title && { title };
      }),
    );
  }

  // Reward packs, once their lesson and files exist.
  for (const pack of packs) {
    const unlockedBy = lessonIds.get(pack.unlockedBy);
    if (!unlockedBy) {
      report.warnings.push(
        `Pack "${pack.slug}": lesson "${pack.unlockedBy}" not found, skipped`,
      );
      continue;
    }
    const items = pack.items.flatMap((item) => {
      const file = mediaIds.get(item.file);
      if (!file)
        report.warnings.push(
          `Pack "${pack.slug}": ${item.file} is not in Media yet, left out`,
        );
      return file ? [{ ...item, file }] : [];
    });
    if (!items.length) continue;
    await upsert(
      payload,
      report,
      "packs",
      { slug: pack.slug },
      { ...pack, unlockedBy, items },
      saveAs(used.lessons.has(pack.unlockedBy)),
      // Pack items are rows shared by every language; only their words
      // are translated, so the rows are matched by position.
      translated(tr, (o) => {
        const p = o.packs.get(pack.slug);
        return (
          p && {
            title: p.title,
            summary: p.summary,
            items: (ids: (number | string)[]) =>
              items.map((item, i) => ({
                ...item,
                id: ids[i],
                title: p.items[i]?.title ?? item.title,
                description: p.items[i]?.description ?? item.description,
              })),
          }
        );
      }),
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
  mode: SaveMode,
  translations: Translated[] = [],
): Promise<number | string> {
  let saved = mode;
  let id: number | string;
  if (mode !== "publish")
    id = await save(payload, report, collection, match, data, mode);
  else
    try {
      id = await save(payload, report, collection, match, data, mode);
    } catch (error) {
      // Publishing checks required fields that drafts skip. If one
      // document fails, keep it as a draft and carry on, so the rest
      // still goes live.
      if (!(error instanceof ValidationError)) throw error;
      report.warnings.push(
        `${collection}: ${String(data.slug ?? data.title ?? "")} kept as a draft, not published: ${error.message}`,
      );
      saved = "draft";
      id = await save(payload, report, collection, match, data, "draft");
    }
  for (const t of translations)
    await saveTranslation(payload, report, collection, id, t, saved);
  return id;
}

/** One document's words in another language. */
type Translated = {
  locale: TranslatedLocale;
  /** Fields to save; `items` may be built from the saved row ids. */
  data: Record<string, unknown>;
};

/**
 * Saves the translated words on a document already saved in English, the
 * same way (draft or published). A translation that fails is reported and
 * skipped: the English text shows instead.
 */
async function saveTranslation(
  payload: Payload,
  report: ImportReport,
  collection: CollectionSlug,
  id: number | string,
  { locale, data }: Translated,
  mode: SaveMode,
) {
  try {
    let fields = data;
    if (typeof data.items === "function") {
      const doc = (await payload.findByID({
        collection,
        id,
        depth: 0,
        draft: mode !== "plain",
        locale,
      })) as { items?: { id?: number | string }[] };
      const rowIds = (doc.items ?? []).map((r) => r.id ?? "");
      fields = {
        ...data,
        items: (data.items as (ids: (number | string)[]) => unknown)(rowIds),
      };
    }
    await payload.update({
      collection,
      id,
      locale,
      ...(mode === "publish"
        ? { data: { ...fields, _status: "published" } as never }
        : mode === "draft"
          ? { data: fields as never, draft: true }
          : { data: fields as never }),
    });
  } catch (error) {
    report.warnings.push(
      `${collection} ${id}: ${locale} translation not saved: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

type OutlineWords = {
  lessons: Map<string, LessonSpec>;
  phases: Map<
    string,
    {
      title: string;
      outcome?: string;
      milestone: { title: string; description?: string };
    }
  >;
  modules: Map<string, { title: string; outcome?: string }>;
  routes: Map<
    string,
    {
      name: string;
      summary?: string;
      intro?: { title: string; text: string }[];
    }
  >;
  tracks: Map<string, string>;
  roadmaps: Map<string, string>;
  packs: Map<string, PackSpec>;
};

type Translations = Record<TranslatedLocale, OutlineWords>;

/** One translation per language, where the language has one. */
function translated(
  tr: Translations,
  pick: (words: OutlineWords) => Record<string, unknown> | undefined | "",
): Translated[] {
  return TRANSLATED_LOCALES.flatMap((locale) => {
    const data = pick(tr[locale]);
    return data ? [{ locale, data }] : [];
  });
}

/** Reads content/translations/<lang>/ for every translated language. */
async function loadTranslations(
  contentDir: string,
  english: Map<string, LessonSpec>,
  report: ImportReport,
): Promise<Translations> {
  const out = {} as Translations;
  for (const locale of TRANSLATED_LOCALES) {
    const root = path.join(contentDir, TRANSLATIONS_DIR, locale);
    const words: OutlineWords = {
      lessons: new Map(),
      phases: new Map(),
      modules: new Map(),
      routes: new Map(),
      tracks: new Map(),
      roadmaps: new Map(),
      packs: new Map(),
    };
    out[locale] = words;
    for (const file of await listFiles(path.join(root, "lessons"), ".md")) {
      const rel = path.relative(contentDir, file);
      try {
        const spec = parseLesson(await readFile(file, "utf8"), rel);
        const en = english.get(spec.slug);
        const problems = en
          ? translationProblems(en, spec)
          : [`no English lesson "${spec.slug}"`];
        if (problems.length)
          report.warnings.push(`${rel}: skipped, ${problems.join("; ")}`);
        else words.lessons.set(spec.slug, spec);
      } catch (error) {
        report.warnings.push(
          `${rel}: skipped, ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }
    for (const file of [
      ...(await listFiles(path.join(root, "shared"), ".yaml")),
      ...(await listFiles(path.join(root, "routes"), ".yaml")),
    ]) {
      const rel = path.relative(contentDir, file);
      try {
        const spec = parseOutline(await readFile(file, "utf8"), rel);
        if (spec.route) {
          words.routes.set(spec.route.slug, spec.route);
          words.tracks.set(spec.route.track.slug, spec.route.track.name);
          if (spec.roadmap)
            words.roadmaps.set(spec.route.slug, spec.roadmap.title);
        }
        for (const p of spec.phases) {
          if ("ref" in p) continue;
          words.phases.set(p.slug, p);
          for (const m of p.modules) words.modules.set(m.slug, m);
        }
      } catch (error) {
        report.warnings.push(
          `${rel}: skipped, ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }
    for (const file of await listFiles(path.join(root, "packs"), ".yaml")) {
      const rel = path.relative(contentDir, file);
      try {
        const pack = parsePack(await readFile(file, "utf8"), rel);
        words.packs.set(pack.slug, pack);
      } catch (error) {
        report.warnings.push(
          `${rel}: skipped, ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }
  }
  return out;
}

async function save(
  payload: Payload,
  report: ImportReport,
  collection: CollectionSlug,
  match: Record<string, unknown>,
  data: Record<string, unknown>,
  mode: SaveMode,
): Promise<number | string> {
  const drafts = mode !== "plain";
  // Publish: saved as the live version. Draft: saved next to the live one.
  const status = (s: string) => ({ ...data, _status: s }) as never;
  const save =
    mode === "publish"
      ? { data: status("published") }
      : mode === "draft"
        ? { data: data as never, draft: true }
        : { data: data as never };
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
    await payload.update({ collection, id: doc.id, ...save });
    report.updated.push(label);
    return doc.id;
  }
  const created = await payload.create({
    collection,
    ...save,
    ...(mode === "draft" ? { data: status("draft") } : {}),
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
