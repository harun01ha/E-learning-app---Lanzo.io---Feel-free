import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// External videos, guides and articles we recommend. Reused across lessons.
export const Resources: CollectionConfig = {
  slug: "resources",
  admin: {
    group: "Library",
    useAsTitle: "title",
    defaultColumns: ["title", "kind", "publisher", "linkStatus"],
  },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "url", type: "text", required: true },
    {
      type: "row",
      fields: [
        {
          name: "kind",
          type: "select",
          required: true,
          options: [
            { label: "Video", value: "video" },
            { label: "Guide or document", value: "doc" },
            { label: "Article", value: "article" },
            { label: "Tool page", value: "tool_page" },
          ],
        },
        {
          name: "language",
          type: "select",
          defaultValue: "en",
          options: [
            { label: "English", value: "en" },
            { label: "Spanish", value: "es" },
            { label: "Chinese", value: "zh" },
            { label: "Russian", value: "ru" },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "publisher", type: "text" },
        { name: "author", type: "text" },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "publishedAt", type: "date" },
        { name: "lastCheckedAt", type: "date" },
        {
          name: "linkStatus",
          type: "select",
          defaultValue: "ok",
          options: [
            { label: "OK", value: "ok" },
            { label: "Broken", value: "broken" },
            { label: "Changed", value: "changed" },
          ],
        },
      ],
    },
    {
      name: "licenseNote",
      type: "textarea",
      admin: {
        description: "Who owns it and whether we may embed or link it.",
      },
    },
    { name: "embedAllowed", type: "checkbox" },
  ],
};
