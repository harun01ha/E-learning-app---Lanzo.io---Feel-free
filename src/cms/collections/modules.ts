import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { draftVersions } from "../fields/common";
import { slugField } from "../fields/slug";

export const Modules: CollectionConfig = {
  slug: "modules",
  admin: {
    group: "Roadmaps",
    useAsTitle: "title",
    defaultColumns: ["title", "_status"],
  },
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    { name: "outcome", type: "textarea", localized: true },
    {
      name: "lessons",
      type: "relationship",
      relationTo: "lessons",
      hasMany: true,
      admin: { description: "In order. Drag to reorder." },
    },
    slugField(),
  ],
};
