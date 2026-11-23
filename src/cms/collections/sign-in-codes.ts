import type { CollectionConfig } from "payload";

import { isAdmin } from "../access";

// The 6-digit codes sent by email to sign in. Only a fingerprint of the code
// is kept, never the code itself; each one lasts 10 minutes and allows 5 tries.
export const SignInCodes: CollectionConfig = {
  slug: "sign-in-codes",
  labels: { singular: "Sign-in code", plural: "Sign-in codes" },
  admin: { hidden: true },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "email", type: "email", required: true, index: true },
    { name: "codeHash", type: "text", required: true },
    { name: "expiresAt", type: "date", required: true },
    { name: "attempts", type: "number", defaultValue: 0 },
  ],
};
