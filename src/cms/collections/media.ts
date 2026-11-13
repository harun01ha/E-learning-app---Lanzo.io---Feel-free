import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// Images used in lessons, and the files in reward packs. Every file records where it came from
// and whether we may use it.
export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Library" },
  access: {
    // Files are served publicly so lesson images load on the site.
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  upload: {
    mimeTypes: [
      "image/*",
      "application/pdf",
      // Reward packs: spreadsheets and documents.
      "text/csv",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
    imageSizes: [
      { name: "card", width: 640 },
      { name: "content", width: 1280 },
    ],
  },
  fields: [
    {
      name: "alt",
      label: "Alt text (what the image shows, or the file's title)",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "rights",
      type: "select",
      required: true,
      defaultValue: "own_screenshot",
      options: [
        { label: "Our own screenshot or image", value: "own_screenshot" },
        { label: "Licensed", value: "licensed" },
        { label: "Public domain", value: "public_domain" },
      ],
    },
    {
      name: "source",
      type: "text",
      admin: { description: "Where it came from." },
    },
    { name: "credit", type: "text" },
  ],
};
