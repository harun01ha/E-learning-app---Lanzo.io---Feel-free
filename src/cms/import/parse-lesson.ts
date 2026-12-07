import { parse as parseYaml } from "yaml";

/**
 * Parses a lesson written as a Markdown file into plain data.
 *
 * Format: YAML front matter between `---` lines, then the lesson body.
 * Plain Markdown becomes a text block. Special blocks use `:::` fences:
 *
 *   ::: why                      -> "Why this matters"
 *   ::: step Title [screenshot]  -> instruction step (flag: needs screenshot)
 *   ::: step Title [screenshot 5-1-a.png] -> same, filled from that Media file
 *   ::: image 5-1-a.png          -> picture from that Media file; body = caption
 *   ::: callout tip|warning|mistake
 *   ::: resource https://...     -> body = why it's worth it
 *   ::: tool Shopify             -> body = optional note
 *   ::: checklist Optional title -> "- item" lines; "(optional)" at the end
 *   ::: assignment note|link|none Title
 *   ::: diagram flow|compare|split Title -> a drawing (see content/README.md)
 *   :::                          -> closes the block
 *
 * Rich text stays Markdown here; the importer converts it for the editor.
 */

export type LessonBlockSpec =
  | { blockType: "richText"; body: string }
  | {
      blockType: "instructionStep";
      title: string;
      body: string;
      needsScreenshot: boolean;
      // File name of the screenshot in Media, once it has been chosen.
      screenshotFile?: string;
    }
  | { blockType: "image"; file: string; caption?: string }
  | { blockType: "callout"; kind: "tip" | "warning" | "mistake"; body: string }
  | { blockType: "resource"; url: string; why: string }
  | { blockType: "tool"; name: string; note: string }
  | {
      blockType: "checklist";
      title?: string;
      items: { text: string; required: boolean }[];
    }
  | {
      blockType: "assignment";
      title: string;
      instructions: string;
      proofType: "none" | "note" | "link";
    }
  | {
      blockType: "diagram";
      kind: DiagramKind;
      title: string;
      columnA?: string;
      columnB?: string;
      items: { label: string; a?: string; b?: string; value?: number }[];
      caption?: string;
    }
  | {
      blockType: "knowledgeCheck";
      question: string;
      hint?: string;
      options: { text: string; correct: boolean; feedback?: string }[];
    };

export type LessonSpec = {
  slug: string;
  title: string;
  summary?: string;
  outcome?: string;
  estMinutes?: number;
  difficulty?: "easy" | "medium" | "hard";
  estCostText?: string;
  accessTier: "free" | "premium";
  reviewDueAt?: string;
  verifyNotes?: string;
  sources: { label: string; url?: string; note?: string }[];
  whyItMatters?: string;
  blocks: LessonBlockSpec[];
};

export class LessonParseError extends Error {
  constructor(file: string, message: string) {
    super(`${file}: ${message}`);
  }
}

const DIAGRAM_KINDS = ["flow", "compare", "split"] as const;
export type DiagramKind = (typeof DIAGRAM_KINDS)[number];

const CALLOUT_KINDS = ["tip", "warning", "mistake"] as const;
const PROOF_TYPES = ["none", "note", "link"] as const;

export function parseLesson(source: string, file = "lesson"): LessonSpec {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new LessonParseError(file, "missing front matter");
  const meta = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
  const body = match[2];

  if (typeof meta.slug !== "string" || !meta.slug) {
    throw new LessonParseError(file, "front matter needs a slug");
  }
  if (typeof meta.title !== "string" || !meta.title) {
    throw new LessonParseError(file, "front matter needs a title");
  }

  const spec: LessonSpec = {
    slug: meta.slug,
    title: meta.title,
    summary: optionalString(meta.summary),
    outcome: optionalString(meta.outcome),
    estMinutes:
      typeof meta.estMinutes === "number" ? meta.estMinutes : undefined,
    difficulty: oneOf(meta.difficulty, ["easy", "medium", "hard"] as const),
    estCostText: optionalString(meta.estCostText),
    accessTier: meta.accessTier === "premium" ? "premium" : "free",
    reviewDueAt: meta.reviewDueAt ? String(meta.reviewDueAt) : undefined,
    verifyNotes: optionalString(meta.verifyNotes),
    sources: Array.isArray(meta.sources)
      ? (meta.sources as Record<string, unknown>[]).map((s) => {
          // An unquoted comma inside { note: a, b } silently becomes an
          // extra key, so reject anything that isn't label, url or note.
          const extra = Object.keys(s).filter(
            (k) => !["label", "url", "note"].includes(k),
          );
          if (extra.length)
            throw new LessonParseError(
              file,
              `source "${String(s.label)}" has unknown keys (${extra.join(", ")}); put text with commas in quotes`,
            );
          return {
            label: String(s.label ?? s.url ?? "Source"),
            url: optionalString(s.url),
            note: optionalString(s.note),
          };
        })
      : [],
    blocks: [],
  };

  const lines = body.split(/\r?\n/);
  let text: string[] = [];
  const flushText = () => {
    const md = text.join("\n").trim();
    if (md) spec.blocks.push({ blockType: "richText", body: md });
    text = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(/^:::\s*(\w+)\s*(.*)$/);
    if (!open) {
      text.push(lines[i]);
      continue;
    }
    flushText();
    const [, kind, rawArgs] = open;
    const args = rawArgs.trim();
    const inner: string[] = [];
    let closed = false;
    for (i = i + 1; i < lines.length; i++) {
      if (/^\s*:::\s*$/.test(lines[i])) {
        closed = true;
        break;
      }
      inner.push(lines[i]);
    }
    if (!closed) {
      throw new LessonParseError(file, `"::: ${kind}" is never closed`);
    }
    const content = inner.join("\n").trim();
    spec.blocks.push(...toBlock(file, kind, args, content, spec));
  }
  flushText();
  return spec;
}

function toBlock(
  file: string,
  kind: string,
  args: string,
  content: string,
  spec: LessonSpec,
): LessonBlockSpec[] {
  switch (kind) {
    case "why":
      spec.whyItMatters = content;
      return [];
    case "step": {
      const marker = /\[screenshot(?:\s+([^\]\s]+))?\]/i.exec(args);
      const title = args.replace(/\[screenshot[^\]]*\]/i, "").trim();
      if (!title) throw new LessonParseError(file, "a step needs a title");
      return [
        {
          blockType: "instructionStep",
          title,
          body: content,
          needsScreenshot: Boolean(marker),
          ...(marker?.[1] ? { screenshotFile: marker[1] } : {}),
        },
      ];
    }
    case "image": {
      if (!/^[\w.-]+\.(png|jpe?g|webp|gif|svg)$/i.test(args)) {
        throw new LessonParseError(
          file,
          `an image needs a file name like 5-1-a.png, not "${args}"`,
        );
      }
      return [
        {
          blockType: "image",
          file: args,
          ...(content ? { caption: content } : {}),
        },
      ];
    }
    case "callout": {
      const calloutKind = oneOf(args, CALLOUT_KINDS);
      if (!calloutKind) {
        throw new LessonParseError(
          file,
          `callout must be tip, warning or mistake, not "${args}"`,
        );
      }
      return [{ blockType: "callout", kind: calloutKind, body: content }];
    }
    case "resource":
      if (!args) throw new LessonParseError(file, "a resource needs a URL");
      return [{ blockType: "resource", url: args, why: content }];
    case "tool":
      if (!args) throw new LessonParseError(file, "a tool needs a name");
      return [{ blockType: "tool", name: args, note: content }];
    case "checklist": {
      const items = content
        .split("\n")
        .map((line) => line.match(/^\s*[-*]\s+(?:\[ \]\s*)?(.+)$/)?.[1]?.trim())
        .filter((item): item is string => Boolean(item))
        .map((item) => {
          const optional = /\(optional\)\s*$/i.test(item);
          return {
            text: item.replace(/\s*\(optional\)\s*$/i, ""),
            required: !optional,
          };
        });
      if (!items.length)
        throw new LessonParseError(file, "a checklist needs items");
      return [{ blockType: "checklist", title: args || undefined, items }];
    }
    case "assignment": {
      const [first, ...rest] = args.split(/\s+/);
      const proofType = oneOf(first, PROOF_TYPES);
      const title = (proofType ? rest.join(" ") : args).trim();
      if (!title)
        throw new LessonParseError(file, "an assignment needs a title");
      return [
        {
          blockType: "assignment",
          title,
          instructions: content,
          proofType: proofType ?? "none",
        },
      ];
    }
    case "check": {
      // ::: check Question?
      // - [x] Right answer :: why it's right
      // - [ ] Wrong answer :: why not
      // Hint: optional nudge
      if (!args) throw new LessonParseError(file, "a check needs a question");
      let hint: string | undefined;
      const options: { text: string; correct: boolean; feedback?: string }[] =
        [];
      for (const line of content.split("\n")) {
        const h = line.match(/^\s*hint:\s*(.+)$/i);
        if (h) {
          hint = h[1].trim();
          continue;
        }
        const m = line.match(/^\s*[-*]\s+\[( |x|X)\]\s+(.+)$/);
        if (!m) {
          if (line.trim())
            throw new LessonParseError(
              file,
              `check "${args}": each answer starts with "- [x]" or "- [ ]"`,
            );
          continue;
        }
        const [text, feedback] = m[2].split(/\s+::\s+/, 2);
        options.push({
          text: text.trim(),
          correct: m[1].toLowerCase() === "x",
          feedback: feedback?.trim() || undefined,
        });
      }
      if (options.length < 2 || options.length > 4)
        throw new LessonParseError(
          file,
          `check "${args}" needs 2 to 4 answers`,
        );
      if (options.filter((o) => o.correct).length !== 1)
        throw new LessonParseError(
          file,
          `check "${args}" needs exactly one right answer`,
        );
      return [{ blockType: "knowledgeCheck", question: args, hint, options }];
    }
    case "diagram":
      return [parseDiagram(file, args, content)];
    default:
      throw new LessonParseError(file, `unknown block "::: ${kind}"`);
  }
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function oneOf<T extends string>(
  value: unknown,
  options: readonly T[],
): T | undefined {
  return options.includes(value as T) ? (value as T) : undefined;
}

/**
 * ::: diagram flow Title        - Label :: detail          (2-10 parts)
 * ::: diagram compare Title     A: Option one / B: Option two, then
 *                               - Row label :: first | second
 * ::: diagram split Title       - Label :: $12.50  (the number sizes the part)
 *                               = Profit :: $4     (the result, highlighted)
 * Caption: optional line under the drawing
 */
function parseDiagram(
  file: string,
  args: string,
  content: string,
): LessonBlockSpec {
  const [first, ...rest] = args.split(/\s+/);
  const kind = oneOf(first, DIAGRAM_KINDS);
  const title = rest.join(" ").trim();
  if (!kind)
    throw new LessonParseError(
      file,
      `diagram must be flow, compare or split, not "${first}"`,
    );
  if (!title) throw new LessonParseError(file, "a diagram needs a title");
  let columnA: string | undefined;
  let columnB: string | undefined;
  let caption: string | undefined;
  const items: { label: string; a?: string; b?: string; value?: number }[] = [];
  for (const line of content.split("\n")) {
    if (!line.trim()) continue;
    const head = line.match(/^\s*(A|B|Caption):\s*(.+)$/);
    if (head) {
      if (head[1] === "A") columnA = head[2].trim();
      else if (head[1] === "B") columnB = head[2].trim();
      else caption = head[2].trim();
      continue;
    }
    // "= Profit :: $21" marks the part of a split that is the result.
    const m = line.match(/^\s*([-*=])\s+(.+)$/);
    if (!m)
      throw new LessonParseError(
        file,
        `diagram "${title}": each part starts with "- ", not "${line.trim()}"`,
      );
    const result = m[1] === "=";
    if (result && kind !== "split")
      throw new LessonParseError(
        file,
        `diagram "${title}": only a split can mark a result with "= "`,
      );
    const [label, detail = ""] = m[2].split(/\s+::\s+/, 2);
    const [a, b] =
      kind === "compare"
        ? detail.split(/\s+\|\s+/, 2).map((x) => x.trim())
        : [detail.trim(), undefined];
    const item: { label: string; a?: string; b?: string; value?: number } = {
      label: label.trim(),
    };
    if (a) item.a = a;
    if (b) item.b = b;
    if (result) item.b = "result";
    if (kind === "split") {
      // The first number sizes the part: "$1,250.75" is 1250.75, and a
      // range like "5 to 10 h" counts as 5.
      const n = Number(
        (a ?? "").match(/\d[\d,]*(?:\.\d+)?/)?.[0].replace(/,/g, "") ?? NaN,
      );
      if (!a || !Number.isFinite(n) || n <= 0)
        throw new LessonParseError(
          file,
          `diagram "${title}": each part of a split needs an amount, like "- Fees :: $3.20"`,
        );
      item.value = n;
    }
    if (kind === "compare" && (!a || !b))
      throw new LessonParseError(
        file,
        `diagram "${title}": compare rows look like "- Cost :: $0 | $500"`,
      );
    items.push(item);
  }
  if (items.length < 2 || items.length > 10)
    throw new LessonParseError(file, `diagram "${title}" needs 2 to 10 parts`);
  if (kind === "compare" && (!columnA || !columnB))
    throw new LessonParseError(
      file,
      `diagram "${title}": a compare needs "A: ..." and "B: ..." lines`,
    );
  return {
    blockType: "diagram",
    kind,
    title,
    ...(columnA ? { columnA } : {}),
    ...(columnB ? { columnB } : {}),
    items,
    ...(caption ? { caption } : {}),
  };
}
