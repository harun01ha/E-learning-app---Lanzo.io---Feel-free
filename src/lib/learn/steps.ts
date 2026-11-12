import type { Lesson } from "@/payload-types";

/**
 * Splits a lesson into short steps, one per screen, so nobody faces a wall
 * of text:
 *
 * 1. "Before you start": the summary, the result and why it matters.
 * 2. One step per "##" heading in the text, and one per instruction step.
 * 3. Tips, pictures, resources and tools stay with the step they follow.
 * 4. Each checklist and each task is a step of its own.
 * 5. A very long text step is cut at a "###" heading or a paragraph.
 *
 * The lesson's minutes are shared out by how much there is to read and do.
 */

export type RichNode = {
  type: string;
  tag?: string;
  text?: string;
  children?: RichNode[];
  [key: string]: unknown;
};

export type LessonBlock = NonNullable<Lesson["blocks"]>[number];

export type Part =
  { kind: "text"; nodes: RichNode[] } | { kind: "block"; block: LessonBlock };

export type StepSpec =
  | { kind: "intro"; title: string; minutes: number }
  | { kind: "content"; title: string; minutes: number; parts: Part[] }
  | {
      kind: "checklist";
      title: string;
      minutes: number;
      items: string[];
    }
  | {
      kind: "task";
      title: string;
      minutes: number;
      proof: "none" | "note" | "link";
      instructions: RichNode[];
    }
  | {
      kind: "check";
      title: string;
      minutes: number;
      question: string;
      hint: string | null;
      options: { text: string; correct: boolean; feedback: string | null }[];
    };

const LONG_STEP_WORDS = 320;
const CHUNK_WORDS = 220;

export function plainText(node: RichNode): string {
  if (typeof node.text === "string") return node.text;
  return (node.children ?? []).map(plainText).join(" ");
}

export function wordCount(nodes: RichNode[]): number {
  return nodes.map(plainText).join(" ").split(/\s+/).filter(Boolean).length;
}

const rootChildren = (value: unknown): RichNode[] => {
  const root = (value as { root?: { children?: RichNode[] } } | null)?.root;
  return Array.isArray(root?.children) ? root.children : [];
};

const isHeading = (n: RichNode, tags: string[]) =>
  n.type === "heading" && tags.includes(n.tag ?? "");

type ContentStep = Extract<StepSpec, { kind: "content" }>;

export function buildSteps(
  lesson: Pick<Lesson, "blocks" | "estMinutes">,
): StepSpec[] {
  const steps: StepSpec[] = [
    { kind: "intro", title: "Before you start", minutes: 0 },
  ];
  let current = null as ContentStep | null;
  let untitled = 0;

  const startContent = (title?: string) => {
    const step: ContentStep = {
      kind: "content",
      title: title || (untitled++ === 0 ? "The basics" : "More on this"),
      minutes: 0,
      parts: [],
    };
    steps.push(step);
    current = step;
    return step;
  };
  const addText = (node: RichNode) => {
    const step: ContentStep = current ?? startContent();
    const last = step.parts.at(-1);
    if (last?.kind === "text") last.nodes.push(node);
    else step.parts.push({ kind: "text", nodes: [node] });
  };

  for (const block of lesson.blocks ?? []) {
    switch (block.blockType) {
      case "richText":
        for (const node of rootChildren(block.body)) {
          if (isHeading(node, ["h1", "h2"])) startContent(plainText(node));
          else addText(node);
        }
        break;
      case "instructionStep":
        startContent(block.title).parts.push({ kind: "block", block });
        break;
      case "checklist":
        steps.push({
          kind: "checklist",
          title: block.title || "Check your work",
          minutes: 0,
          items: block.items.map((i) => i.text),
        });
        current = null;
        break;
      case "assignment":
        steps.push({
          kind: "task",
          title: block.title,
          minutes: 0,
          proof: block.proofType,
          instructions: rootChildren(block.instructions),
        });
        current = null;
        break;
      case "knowledgeCheck":
        steps.push({
          kind: "check",
          title: "Quick check",
          minutes: 0,
          question: block.question,
          hint: block.hint ?? null,
          options: (block.options ?? []).map((o) => ({
            text: o.text,
            correct: Boolean(o.correct),
            feedback: o.feedback ?? null,
          })),
        });
        current = null;
        break;
      default:
        (current ?? startContent("Good to know")).parts.push({
          kind: "block",
          block,
        });
    }
  }

  const final: StepSpec[] = steps
    .filter((s) => s.kind !== "content" || s.parts.length > 0)
    .flatMap((s): StepSpec[] => (s.kind === "content" ? splitLong(s) : [s]));
  shareMinutes(final, lesson.estMinutes ?? null);
  return final;
}

/** Cuts a long, text-only step into parts of about CHUNK_WORDS words. */
function splitLong(step: ContentStep): ContentStep[] {
  if (step.parts.some((p) => p.kind !== "text")) return [step];
  const nodes = step.parts.flatMap((p) => (p.kind === "text" ? p.nodes : []));
  const total = wordCount(nodes);
  if (total <= LONG_STEP_WORDS) return [step];

  const chunks: RichNode[][] = [[]];
  let words = 0;
  let left = total;
  for (const node of nodes) {
    const w = wordCount([node]);
    const chunk = chunks.at(-1)!;
    const cutHere =
      chunk.length > 0 &&
      left >= 80 &&
      (words >= CHUNK_WORDS ||
        (isHeading(node, ["h3", "h4"]) && words >= CHUNK_WORDS / 2));
    if (cutHere) {
      chunks.push([node]);
      words = w;
    } else {
      chunk.push(node);
      words += w;
    }
    left -= w;
  }
  return chunks.map((chunk, i) => ({
    kind: "content",
    title: i === 0 ? step.title : `${step.title} (continued)`,
    minutes: 0,
    parts: [{ kind: "text", nodes: chunk }],
  }));
}

function weight(step: StepSpec): number {
  switch (step.kind) {
    case "intro":
      return 60;
    case "checklist":
      return 40 + 30 * step.items.length;
    case "check":
      return 60;
    case "task":
      return 200 + wordCount(step.instructions);
    case "content":
      return Math.max(
        60,
        step.parts.reduce(
          (t, p) =>
            t +
            (p.kind === "text"
              ? wordCount(p.nodes)
              : p.block.blockType === "instructionStep"
                ? 150 + wordCount(rootChildren(p.block.body))
                : 50),
          0,
        ),
      );
  }
}

function shareMinutes(steps: StepSpec[], estMinutes: number | null) {
  const weights = steps.map(weight);
  const sum = weights.reduce((a, b) => a + b, 0);
  const total = estMinutes && estMinutes > 0 ? estMinutes : sum / 200;
  steps.forEach((s, i) => {
    s.minutes = Math.max(1, Math.round((total * weights[i]) / sum));
  });
}
