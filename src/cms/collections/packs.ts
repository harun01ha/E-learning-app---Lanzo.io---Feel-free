import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { draftVersions } from "../fields/common";
import { slugField } from "../fields/slug";

// Milestone rewards: a pack of useful files (spreadsheets, templates,
// checklists, guides) a learner unlocks by confirming a real action in a
// lesson, such as "I've opened my account". The reward is for doing the
// step, never for which link was used (affiliate programmes ban that).
export const Packs: CollectionConfig = {
  slug: "packs",
  admin: {
    group: "Roadmaps",
    useAsTitle: "title",
    defaultColumns: ["title", "route", "unlockedBy", "_status"],
    description:
      "Rewards learners unlock by confirming a lesson's action. Files go in Media.",
  },
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    {
      name: "summary",
      type: "textarea",
      localized: true,
      admin: { description: "One sentence: what's inside and why it helps." },
    },
    {
      name: "unlockedBy",
      label: "Unlocked by",
      type: "relationship",
      relationTo: "lessons",
      required: true,
      admin: {
        description:
          "The lesson whose action unlocks this pack, when the learner ticks it as done.",
      },
    },
    {
      name: "route",
      type: "text",
      admin: {
        position: "sidebar",
        description: "Route slug, or empty for every route.",
      },
    },
    {
      name: "items",
      type: "array",
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true, localized: true },
        {
          name: "kind",
          type: "select",
          required: true,
          options: [
            { label: "Spreadsheet", value: "spreadsheet" },
            { label: "Template", value: "template" },
            { label: "Checklist", value: "checklist" },
            { label: "Guide", value: "guide" },
          ],
        },
        { name: "description", type: "textarea", localized: true },
        {
          name: "file",
          type: "upload",
          relationTo: "media",
          required: true,
        },
      ],
    },
    slugField(),
  ],
};
