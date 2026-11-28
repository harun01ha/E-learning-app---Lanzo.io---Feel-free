import type { LessonBlockSpec, LessonSpec } from "./parse-lesson";

/**
 * Lesson translations live next to nothing: each one is a copy of an English
 * lesson file at the same path under content/translations/<language>/ (see
 * content/translations/README.md). English stays the master copy; only the
 * words change.
 */
export const TRANSLATED_LOCALES = ["es", "fr", "de"] as const;
export type TranslatedLocale = (typeof TRANSLATED_LOCALES)[number];
export const TRANSLATIONS_DIR = "translations";

/** The parts of a lesson a translation may change. */
export type LessonTranslation = Pick<
  LessonSpec,
  "title" | "summary" | "outcome" | "estCostText" | "whyItMatters" | "blocks"
>;

const textLength = (spec: LessonSpec) =>
  JSON.stringify([
    spec.title,
    spec.summary,
    spec.outcome,
    spec.whyItMatters,
    spec.blocks,
  ]).length;

/** What makes a block the same block in every language. */
function shape(b: LessonBlockSpec): string {
  switch (b.blockType) {
    case "richText":
      return "text";
    case "instructionStep":
      return `step:${b.needsScreenshot}:${b.screenshotFile ?? ""}`;
    case "image":
      return `image:${b.file}`;
    case "callout":
      return `callout:${b.kind}`;
    case "resource":
      return `resource:${b.url}`;
    case "tool":
      return `tool:${b.name}`;
    case "checklist":
      return `checklist:${b.items.map((i) => (i.required ? "r" : "o")).join("")}`;
    case "assignment":
      return `assignment:${b.proofType}`;
    case "knowledgeCheck":
      return `check:${b.options.map((o) => (o.correct ? "x" : "_")).join("")}:${Boolean(b.hint)}:${b.options.map((o) => Boolean(o.feedback)).join(",")}`;
  }
}

/**
 * Problems that would make a translation teach something different from
 * the English lesson: a missing step, another screenshot, a changed link
 * or right answer. An empty list means it can be imported.
 */
export function translationProblems(
  english: LessonSpec,
  translated: LessonSpec,
): string[] {
  const problems: string[] = [];
  if (translated.slug !== english.slug)
    problems.push(`slug is "${translated.slug}", not "${english.slug}"`);
  for (const key of ["summary", "outcome", "estCostText"] as const)
    if (Boolean(english[key]) !== Boolean(translated[key]))
      problems.push(`${key} is ${translated[key] ? "extra" : "missing"}`);
  if (Boolean(english.whyItMatters) !== Boolean(translated.whyItMatters))
    problems.push(
      `"::: why" is ${translated.whyItMatters ? "extra" : "missing"}`,
    );
  const en = english.blocks.map(shape);
  const tr = translated.blocks.map(shape);
  if (en.length !== tr.length)
    problems.push(`has ${tr.length} blocks, English has ${en.length}`);
  for (let i = 0; i < Math.min(en.length, tr.length); i++)
    if (en[i] !== tr[i]) {
      problems.push(`block ${i + 1} is "${tr[i]}", English has "${en[i]}"`);
      break;
    }
  // Much shorter or longer than the English usually means something was
  // cut off or pasted twice.
  const ratio = textLength(translated) / Math.max(1, textLength(english));
  if (ratio < 0.7 || ratio > 1.8)
    problems.push(`is ${Math.round(ratio * 100)}% as long as the English`);
  return problems;
}

/** The fields the importer saves in the translation's language. */
export function translationFields(spec: LessonSpec): LessonTranslation {
  return {
    title: spec.title,
    summary: spec.summary,
    outcome: spec.outcome,
    estCostText: spec.estCostText,
    whyItMatters: spec.whyItMatters,
    blocks: spec.blocks,
  };
}
