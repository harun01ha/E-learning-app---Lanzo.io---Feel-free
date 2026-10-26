import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { accessTierField, draftVersions } from "../fields/common";
import { slugField } from "../fields/slug";

// A stage of a roadmap. Ends with one milestone: a real result the learner
// can check, never "understand X".
export const Phases: CollectionConfig = {
  slug: "phases",
  admin: {
    group: "Roadmaps",
    useAsTitle: "title",
    defaultColumns: ["title", "accessTier", "_status"],
  },
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    { name: "outcome", type: "textarea", localized: true },
    {
      name: "milestone",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true, localized: true },
        { name: "description", type: "textarea", localized: true },
        {
          name: "badgeIcon",
          type: "text",
          admin: { description: "Icon name." },
        },
      ],
    },
    {
      name: "modules",
      type: "relationship",
      relationTo: "modules",
      hasMany: true,
      admin: { description: "In order. Drag to reorder." },
    },
    accessTierField,
    slugField(),
  ],
};
