import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import { positionField } from "../fields/common";
import { slugField } from "../fields/slug";

// Tracks: E-commerce, Content creation, Digital products, Services.
export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Track", plural: "Tracks" },
  admin: {
    group: "Catalog",
    useAsTitle: "name",
    defaultColumns: ["name", "position"],
  },
  defaultSort: "position",
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    { name: "description", type: "textarea", localized: true },
    slugField("name"),
    positionField,
  ],
};
