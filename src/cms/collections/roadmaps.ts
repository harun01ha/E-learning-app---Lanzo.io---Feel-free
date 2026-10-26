import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { draftVersions } from "../fields/common";

// A route's step-by-step plan: an ordered list of phases. Shared phases
// (Start here, track foundations) are reused by many roadmaps.
export const Roadmaps: CollectionConfig = {
  slug: "roadmaps",
  admin: {
    group: "Roadmaps",
    useAsTitle: "title",
    defaultColumns: ["title", "businessModel", "version", "_status"],
  },
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    {
      name: "businessModel",
      label: "Route",
      type: "relationship",
      relationTo: "business-models",
      required: true,
    },
    {
      type: "row",
      fields: [
        { name: "version", type: "number", defaultValue: 1, min: 1 },
        {
          name: "estTotalHours",
          label: "Estimated total hours",
          type: "number",
          min: 0,
        },
      ],
    },
    {
      name: "phases",
      type: "relationship",
      relationTo: "phases",
      hasMany: true,
      admin: { description: "In order. Drag to reorder." },
    },
  ],
};
