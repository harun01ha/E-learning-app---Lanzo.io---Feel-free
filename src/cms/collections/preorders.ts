import type { CollectionConfig } from "payload";

import { FOUNDING_SPOTS } from "@/components/preorder/offer";

import { isAdmin } from "../access";

// People who signed up on the pre-order page (the home page) before launch.
// Two kinds: the free early-access list, and founding members who reserved
// $69.99/year for when the app opens. Nobody pays anything here: founding
// members get a private link to buy through Apple on launch day.
export const Preorders: CollectionConfig = {
  slug: "preorders",
  labels: { singular: "Pre-order sign-up", plural: "Pre-order sign-ups" },
  admin: {
    group: "Launch",
    useAsTitle: "email",
    defaultColumns: ["email", "kind", "foundingSpot", "source", "createdAt"],
    description:
      "Everyone who left their email on the pre-order page. Use Filters > Joined as to see only founding members. Nobody has paid: founding members get a private Apple link on launch day.",
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  defaultSort: "-createdAt",
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "kind",
      label: "Joined as",
      type: "select",
      required: true,
      defaultValue: "list",
      options: [
        { label: "Early-access list (free)", value: "list" },
        { label: "Founding member ($69.99/yr)", value: "founding" },
      ],
    },
    {
      name: "foundingSpot",
      label: "Founding spot",
      type: "number",
      unique: true,
      admin: {
        description: `Their place among the first ${FOUNDING_SPOTS}. Set by the page, in the order people reserved.`,
      },
    },
    {
      name: "source",
      label: "Came from",
      type: "text",
      admin: {
        readOnly: true,
        description:
          'Where the visit came from, if the link said so (for example "tiktok" from lanzo.io/?ref=tiktok).',
      },
    },
    {
      name: "country",
      type: "text",
      admin: {
        readOnly: true,
        description: "Two-letter country, guessed from the connection.",
      },
    },
    {
      name: "notes",
      type: "textarea",
      admin: { description: "Your own notes. Never shown to the person." },
    },
  ],
};
