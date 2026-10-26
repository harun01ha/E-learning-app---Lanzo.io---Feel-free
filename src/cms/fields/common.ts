import type { Field } from "payload";

export const accessTierField: Field = {
  name: "accessTier",
  label: "Access",
  type: "select",
  required: true,
  defaultValue: "free",
  options: [
    { label: "Free", value: "free" },
    { label: "Premium", value: "premium" },
  ],
  admin: { position: "sidebar" },
};

export const difficultyField: Field = {
  name: "difficulty",
  type: "select",
  options: [
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ],
};

export const positionField: Field = {
  name: "position",
  type: "number",
  defaultValue: 0,
  admin: {
    position: "sidebar",
    description: "Lower numbers show first.",
  },
};

// Content is edited as drafts and published when ready; 20 versions are kept.
export const draftVersions = { drafts: true, maxPerDoc: 20 } as const;
