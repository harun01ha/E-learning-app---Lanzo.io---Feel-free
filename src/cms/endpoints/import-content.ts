import path from "path";

import type { Endpoint } from "payload";

import { importContent } from "../import/import-content";

// POST /api/import-content: loads the lessons in the repo's content/ folder
// into the CMS as drafts. Admins only.
export const importContentEndpoint: Endpoint = {
  path: "/import-content",
  method: "post",
  handler: async (req) => {
    if (!req.user) {
      return Response.json({ error: "Not allowed" }, { status: 403 });
    }
    try {
      const report = await importContent(
        req.payload,
        path.resolve(process.cwd(), "content"),
      );
      return Response.json(report);
    } catch (error) {
      req.payload.logger.error({ err: error }, "Content import failed");
      return Response.json(
        { error: error instanceof Error ? error.message : "Import failed" },
        { status: 400 },
      );
    }
  },
};
