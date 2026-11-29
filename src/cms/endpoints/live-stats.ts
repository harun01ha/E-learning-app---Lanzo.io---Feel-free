import type { Endpoint } from "payload";

import { loadLiveStats } from "@/lib/admin/live-stats";

// GET /api/live-stats: the numbers on the admin's live dashboard (visitors,
// signed-in members, revenue). Admins only; the API keys stay on the server.
export const liveStatsEndpoint: Endpoint = {
  path: "/live-stats",
  method: "get",
  handler: async (req) => {
    if (!req.user || req.user.collection !== "users")
      return Response.json({ error: "Not allowed" }, { status: 403 });
    const stats = await loadLiveStats(req.payload, {
      hideUae: req.searchParams?.get("hideUae") === "1",
    });
    return Response.json(stats, { headers: { "Cache-Control": "no-store" } });
  },
};
