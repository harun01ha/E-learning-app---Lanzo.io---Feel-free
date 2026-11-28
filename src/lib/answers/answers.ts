import { readdir, readFile } from "fs/promises";
import path from "path";

import { cacheLife } from "next/cache";
import { parse as parseYaml } from "yaml";

/**
 * Answer pages (/answers): one beginner question each, answered in plain
 * words with real, checked numbers, written from Lanzo's researched
 * lessons. Files live in content/answers/<slug>.md:
 *
 *   ---
 *   slug: fba-vs-fbm
 *   question: "Amazon FBA vs FBM: which is better for a beginner?"
 *   short: The answer in 2 or 3 sentences (shown first, quoted by AI).
 *   description: One line for search results.
 *   topic: Amazon            # groups the list page
 *   route: amazon-fba        # optional: the guide to start from
 *   published: 2026-11-28
 *   updated: 2026-11-28
 *   sources: [{ label: ..., url: ... }]
 *   ---
 *   Markdown body (## headings, lists, tables, **bold**, [links](url)).
 *
 * Rules: no income promises, US and EU examples only, example figures
 * labelled as examples, a checked date on every price.
 */

export type Answer = {
  slug: string;
  question: string;
  short: string;
  description: string;
  topic: string;
  route: string | null;
  published: string;
  updated: string;
  sources: { label: string; url: string }[];
  body: string;
};

const dir = () => path.join(process.cwd(), "content", "answers");

export function parseAnswer(source: string, file = "answer"): Answer {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(
    source.replace(/\r/g, ""),
  );
  if (!m) throw new Error(`${file}: needs front matter between --- lines`);
  const meta = (parseYaml(m[1]) ?? {}) as Record<string, unknown>;
  const need = (k: string) => {
    const v = meta[k];
    if (typeof v !== "string" || !v.trim())
      throw new Error(`${file}: "${k}" is missing`);
    return v.trim();
  };
  const date = (k: string) => {
    const v = meta[k];
    const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s))
      throw new Error(`${file}: "${k}" must be a date like 2026-11-28`);
    return s;
  };
  return {
    slug: need("slug"),
    question: need("question"),
    short: need("short"),
    description: need("description"),
    topic: need("topic"),
    route: typeof meta.route === "string" ? meta.route : null,
    published: date("published"),
    updated: date("updated"),
    sources: Array.isArray(meta.sources)
      ? (meta.sources as { label: string; url: string }[])
      : [],
    body: m[2].trim(),
  };
}

/** Every answer, newest first. */
export async function loadAnswers(): Promise<Answer[]> {
  "use cache";
  cacheLife("max");
  const files = (await readdir(dir()).catch(() => [] as string[]))
    .filter((f) => f.endsWith(".md"))
    .sort();
  const answers = await Promise.all(
    files.map(async (f) =>
      parseAnswer(await readFile(path.join(dir(), f), "utf8"), f),
    ),
  );
  return answers.sort(
    (a, b) =>
      b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug),
  );
}

export async function findAnswer(slug: string): Promise<Answer | null> {
  return (await loadAnswers()).find((a) => a.slug === slug) ?? null;
}
