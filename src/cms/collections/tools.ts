import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// Software and services lessons use (Shopify, Canva, ...).
export const Tools: CollectionConfig = {
  slug: "tools",
  admin: {
    group: "Library",
    useAsTitle: "name",
    defaultColumns: ["name", "costText", "freeTier", "lastCheckedAt"],
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "url", type: "text", required: true },
    {
      name: "costText",
      label: "Cost",
      type: "text",
      localized: true,
      admin: { description: 'For example "From $39/month [verify]".' },
    },
    {
      type: "row",
      fields: [
        { name: "freeTier", label: "Has a free plan", type: "checkbox" },
        {
          name: "affiliate",
          label: "We earn a commission",
          type: "checkbox",
        },
        { name: "lastCheckedAt", type: "date" },
      ],
    },
  ],
};
