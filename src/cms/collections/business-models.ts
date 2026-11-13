import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";
import {
  difficultyField,
  draftVersions,
  positionField,
} from "../fields/common";
import { slugField } from "../fields/slug";

// The 10 routes (Shopify dropshipping, Amazon FBA, ...). The numbers here
// also feed the discovery quiz.
export const BusinessModels: CollectionConfig = {
  slug: "business-models",
  labels: { singular: "Route", plural: "Routes" },
  admin: {
    group: "Catalog",
    useAsTitle: "name",
    defaultColumns: ["name", "category", "_status"],
  },
  defaultSort: "position",
  versions: draftVersions,
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    {
      name: "category",
      label: "Track",
      type: "relationship",
      relationTo: "categories",
      required: true,
    },
    { name: "summary", type: "textarea", localized: true },
    {
      name: "intro",
      label: "Route intro",
      type: "array",
      localized: true,
      maxRows: 4,
      admin: {
        description:
          "The short screens a learner sees the first time they open the route: what the business is and how it works. One idea per row.",
      },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "budgetMinUsd",
          label: "Start budget from (USD)",
          type: "number",
          min: 0,
        },
        {
          name: "budgetMaxUsd",
          label: "Start budget to (USD)",
          type: "number",
          min: 0,
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "hoursMin",
          label: "Hours per week from",
          type: "number",
          min: 0,
        },
        {
          name: "hoursMax",
          label: "Hours per week to",
          type: "number",
          min: 0,
        },
      ],
    },
    {
      type: "row",
      fields: [
        difficultyField,
        {
          name: "riskLevel",
          type: "select",
          options: [
            { label: "Low", value: "low" },
            { label: "Medium", value: "medium" },
            { label: "High", value: "high" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "needsCamera", type: "checkbox" },
        { name: "needsInventory", type: "checkbox" },
        { name: "clientFacing", type: "checkbox" },
      ],
    },
    {
      name: "timeToFirstResult",
      type: "text",
      localized: true,
      admin: { description: 'For example "4 to 8 weeks".' },
    },
    { name: "risks", type: "textarea", localized: true },
    {
      name: "tags",
      type: "array",
      admin: { description: "Interests and skills the quiz matches against." },
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "kind",
              type: "select",
              required: true,
              options: [
                { label: "Interest", value: "interest" },
                { label: "Skill", value: "skill" },
              ],
            },
            { name: "tag", type: "text", required: true },
          ],
        },
      ],
    },
    slugField("name"),
    positionField,
  ],
};
