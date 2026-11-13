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
      name: "affiliateUrl",
      label: "My affiliate link",
      type: "text",
      admin: {
        description:
          'Your referral link for this tool. Once "Use my affiliate link" is ticked, lesson links to the tool\'s home page (or the exact page in Url above) use it. Help pages and articles are never changed.',
      },
    },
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
          label: "Use my affiliate link",
          type: "checkbox",
          admin: {
            description:
              "When ticked and a link is filled in, lessons send learners through your link, labelled as an affiliate link.",
          },
        },
        { name: "lastCheckedAt", type: "date" },
      ],
    },
  ],
};
