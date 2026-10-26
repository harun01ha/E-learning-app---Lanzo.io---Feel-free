import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { lessonBlocks } from "../blocks";
import {
  accessTierField,
  difficultyField,
  draftVersions,
} from "../fields/common";
import { slugField } from "../fields/slug";

// One lesson: fixed header fields so every lesson looks the same, then the
// lesson body built from blocks, ending with a task.
export const Lessons: CollectionConfig = {
  slug: "lessons",
  admin: {
    group: "Roadmaps",
    useAsTitle: "title",
    defaultColumns: ["order", "title", "accessTier", "reviewDueAt", "_status"],
  },
  // Reading order in the admin list (see the "order" field).
  defaultSort: "order",
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Lesson",
          fields: [
            { name: "title", type: "text", required: true, localized: true },
            { name: "summary", type: "textarea", localized: true },
            {
              name: "outcome",
              label: "What you will achieve",
              type: "textarea",
              localized: true,
            },
            {
              name: "whyItMatters",
              label: "Why this matters",
              type: "richText",
              localized: true,
            },
            {
              name: "blocks",
              label: "Lesson body",
              type: "blocks",
              blocks: lessonBlocks,
              localized: true,
            },
          ],
        },
        {
          label: "Details",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "estMinutes",
                  label: "Estimated minutes",
                  type: "number",
                  min: 1,
                },
                difficultyField,
              ],
            },
            {
              name: "estCostText",
              label: "Estimated cost",
              type: "text",
              localized: true,
              admin: {
                description: 'For example "Free" or "About $39/month".',
              },
            },
            {
              name: "nextLessonOverride",
              label: "Next lesson (only if not the next one in order)",
              type: "relationship",
              relationTo: "lessons",
            },
          ],
        },
        {
          label: "Sources and review",
          fields: [
            {
              name: "sources",
              type: "array",
              admin: {
                description:
                  "Research trail. Shown to admins only, never on the site.",
              },
              fields: [
                { name: "label", type: "text", required: true },
                { name: "url", type: "text" },
                { name: "note", type: "textarea" },
              ],
            },
            {
              name: "verifyNotes",
              label: "Facts still to verify",
              type: "textarea",
              admin: { description: "Prices, fees, rules marked [verify]." },
            },
            {
              type: "row",
              fields: [
                { name: "lastVerifiedAt", type: "date" },
                { name: "reviewDueAt", label: "Review by", type: "date" },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "order",
      type: "text",
      admin: {
        position: "sidebar",
        readOnly: true,
        description:
          "Reading order in the route, set by Import drafts. 02.05 = phase 2, lesson 5.",
      },
    },
    accessTierField,
    slugField(),
  ],
};
