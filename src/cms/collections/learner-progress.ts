import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// Each beta learner's progress, copied from their phone so it survives a new
// phone or browser. The app writes it; admins can read it to see how far
// each friend got. Private notes are never sent here.
export const LearnerProgress: CollectionConfig = {
  slug: "learner-progress",
  labels: { singular: "Learner progress", plural: "Learner progress" },
  admin: {
    group: "Beta",
    useAsTitle: "name",
    defaultColumns: [
      "name",
      "route",
      "lessonsDone",
      "actionsDone",
      "checksRight",
      "lastActive",
    ],
    description:
      "How far each tester got. Filled in by the app; private notes stay on their phone.",
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", admin: { readOnly: true } },
    {
      // "tester:<id>" or "team:<id>": whose progress this is.
      name: "owner",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { hidden: true },
    },
    {
      name: "tester",
      type: "relationship",
      relationTo: "testers",
      admin: { readOnly: true },
    },
    {
      type: "row",
      fields: [
        {
          name: "route",
          label: "Chosen route",
          type: "text",
          admin: { readOnly: true },
        },
        {
          name: "lessonsDone",
          label: "Lessons done",
          type: "number",
          admin: { readOnly: true },
        },
        {
          name: "actionsDone",
          label: "Actions done",
          type: "number",
          admin: { readOnly: true },
        },
        {
          name: "checksRight",
          label: "Quick checks right",
          type: "number",
          admin: { readOnly: true },
        },
      ],
    },
    {
      name: "lastActive",
      label: "Last active",
      type: "date",
      admin: { readOnly: true, date: { pickerAppearance: "dayAndTime" } },
    },
    { name: "data", type: "json", admin: { hidden: true } },
  ],
};
