import { connection } from "next/server";

import { publicEnv } from "@/lib/env";
import { checkSupabase } from "@/lib/supabase-health";

// Health check: is the app up, and can it reach the database?
export async function GET() {
  await connection(); // run on every request, never prerender

  const database = await checkSupabase(publicEnv);

  return Response.json(
    { app: "ok", database },
    {
      status: database === "error" ? 503 : 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
