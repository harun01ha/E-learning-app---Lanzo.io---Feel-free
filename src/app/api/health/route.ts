import { connection } from "next/server";

import { publicEnv } from "@/lib/env";
import { checkSupabase } from "@/lib/supabase-health";

// Health check: is the app up, can it reach the database, and are error
// reports and analytics switched on? Reports only on/off, never key values.
export async function GET() {
  await connection(); // run on every request, never prerender

  const database = await checkSupabase(publicEnv);

  return Response.json(
    {
      app: "ok",
      database,
      errorReports: Boolean(
        process.env.SENTRY_DSN ?? publicEnv.NEXT_PUBLIC_SENTRY_DSN,
      ),
      analytics: Boolean(publicEnv.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN),
    },
    {
      status: database === "error" ? 503 : 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
