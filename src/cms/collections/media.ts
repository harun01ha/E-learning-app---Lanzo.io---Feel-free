import type { CollectionConfig } from "payload";

import { hasDownloadKey } from "../../lib/learn/download-key";

import { isAdmin } from "../access";

// Images used in lessons, and the files in reward packs. Every file records where it came from
// and whether we may use it.
export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Library" },
  access: {
    // The admin sees everything. Everyone else can only open lesson
    // pictures one file at a time (so images load in lessons), never the
    // list of files. Toolkit pack files (PDF, spreadsheets) are handed out
    // by /api/download, which checks the learner is signed in and proves it
    // to this collection with a key made from the server secret.
    read: ({ req }) => {
      if (req.user) return true;
      if (req.headers && hasDownloadKey(req.headers)) return true;
      const path = req.url ? new URL(req.url, "http://x").pathname : "";
      if (path.includes("/api/media/file/"))
        return { mimeType: { like: "image/" } };
      return false;
    },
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
