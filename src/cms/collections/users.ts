import type { CollectionConfig } from "payload";

import { throttleLogins } from "../hooks/login-throttle";

// People who can log in to the content admin at /admin.
export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email"],
  },
  auth: {
    // Each internet address gets 6 tries per 10 minutes (hooks below), so
    // one stranger can't lock the admin out. The account itself locks for
    // 10 minutes only after 30 wrong passwords, which needs many addresses.
    // "Forgot password" unlocks it straight away (when email is set up).
    maxLoginAttempts: 30,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    // Only logged-in admins can see or manage admin accounts.
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: { beforeOperation: [throttleLogins] },
  fields: [{ name: "name", type: "text" }],
};
