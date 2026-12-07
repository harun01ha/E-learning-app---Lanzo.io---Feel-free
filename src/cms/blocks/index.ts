import type { Block } from "payload";

// The building blocks of a lesson. Each maps to one component on the site.

export const InstructionStepBlock: Block = {
  slug: "instructionStep",
  labels: { singular: "Instruction step", plural: "Instruction steps" },
  fields: [
    { name: "title", type: "text", required: true },
    // Optional: many steps are a short action whose title says it all.
    { name: "body", type: "richText" },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "link",
      type: "group",
      fields: [
        { name: "label", type: "text" },
        { name: "url", type: "text" },
      ],
    },
    {
      name: "needsScreenshot",
      type: "checkbox",
      admin: { description: "Tick if this step still needs a screenshot." },
    },
  ],
};

export const ImageBlock: Block = {
  slug: "image",
  labels: { singular: "Image", plural: "Images" },
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text" },
  ],
};

export const CalloutBlock: Block = {
  slug: "callout",
  labels: { singular: "Callout", plural: "Callouts" },
  fields: [
    {
      name: "kind",
      type: "select",
      required: true,
      defaultValue: "tip",
      options: [
        { label: "Tip", value: "tip" },
        { label: "Warning", value: "warning" },
        { label: "Common mistake", value: "mistake" },
      ],
    },
    { name: "body", type: "richText", required: true },
  ],
};

export const ResourceBlock: Block = {
  slug: "resource",
  labels: { singular: "Resource", plural: "Resources" },
  fields: [
    {
      name: "resource",
      type: "relationship",
      relationTo: "resources",
      required: true,
    },
    {
      name: "why",
      label: "Why it's worth it",
      type: "textarea",
      required: true,
    },
  ],
};

export const ToolBlock: Block = {
  slug: "tool",
  labels: { singular: "Tool", plural: "Tools" },
  fields: [
    { name: "tool", type: "relationship", relationTo: "tools", required: true },
    { name: "note", type: "textarea" },
  ],
};

export const ChecklistBlock: Block = {
  slug: "checklist",
  labels: { singular: "Checklist", plural: "Checklists" },
  fields: [
    { name: "title", type: "text" },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      admin: {
        description: "Each item becomes a box the learner can tick.",
      },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "required", type: "checkbox", defaultValue: true },
      ],
    },
  ],
};

export const AssignmentBlock: Block = {
  slug: "assignment",
  labels: { singular: "Assignment", plural: "Assignments" },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "instructions", type: "richText", required: true },
    {
      name: "proofType",
      label: "Proof the learner adds",
      type: "select",
      required: true,
      defaultValue: "none",
      options: [
        { label: "None", value: "none" },
        { label: "A note", value: "note" },
        { label: "A link", value: "link" },
      ],
    },
    { name: "required", type: "checkbox", defaultValue: true },
  ],
};

export const RichTextBlock: Block = {
  slug: "richText",
  labels: { singular: "Text", plural: "Text" },
  fields: [{ name: "body", type: "richText", required: true }],
};

/**
 * A quick question inside a lesson. The learner taps an answer and sees
 * right away why it is right or not. Exactly one answer is correct.
 */
export const KnowledgeCheckBlock: Block = {
  slug: "knowledgeCheck",
  labels: { singular: "Knowledge check", plural: "Knowledge checks" },
  fields: [
    { name: "question", type: "text", required: true },
    {
      name: "hint",
      type: "text",
      admin: { description: "Optional. Shown only if the learner asks." },
    },
    {
      name: "options",
      type: "array",
      minRows: 2,
      maxRows: 4,
      required: true,
      fields: [
        { name: "text", type: "text", required: true },
        { name: "correct", type: "checkbox", defaultValue: false },
        {
          name: "feedback",
          type: "textarea",
          admin: { description: "Why this answer is right or not." },
        },
      ],
    },
  ],
};

/**
 * A simple drawing made from text, so it stays sharp, follows dark mode and
 * can be translated: steps with arrows (flow), two options side by side
 * (compare), or how an amount splits into parts (split).
 */
export const DiagramBlock: Block = {
  slug: "diagram",
  labels: { singular: "Diagram", plural: "Diagrams" },
  fields: [
    {
      name: "kind",
      type: "select",
      required: true,
      defaultValue: "flow",
      options: [
        { label: "Steps with arrows", value: "flow" },
        { label: "Compare two options", value: "compare" },
        { label: "How an amount splits", value: "split" },
      ],
    },
    { name: "title", type: "text", required: true },
    {
      type: "row",
      fields: [
        {
          name: "columnA",
          type: "text",
          admin: { description: "Compare only: the first option." },
        },
        {
          name: "columnB",
          type: "text",
          admin: { description: "Compare only: the second option." },
        },
      ],
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 2,
      maxRows: 10,
      fields: [
        { name: "label", type: "text", required: true },
        {
          name: "a",
          label: "Detail (or first option)",
          type: "text",
        },
        { name: "b", label: "Second option (compare only)", type: "text" },
        {
          name: "value",
          type: "number",
          admin: { description: "Split only: the size of this part." },
        },
      ],
    },
    { name: "caption", type: "text" },
  ],
};

export const lessonBlocks: Block[] = [
  InstructionStepBlock,
  ImageBlock,
  CalloutBlock,
  ResourceBlock,
  ToolBlock,
  ChecklistBlock,
  AssignmentBlock,
  KnowledgeCheckBlock,
  DiagramBlock,
  RichTextBlock,
];
