import type { PublicEnv } from "./env";

export type DatabaseStatus = "ok" | "not_configured" | "error";

/**
 * Checks that the app can reach the Supabase project, using only the public
 * URL and public key. Never returns keys or error bodies, so the result is
 * safe to show on a public health page.
 */
export async function checkSupabase(
  env: Pick<
    PublicEnv,
    | "NEXT_PUBLIC_SUPABASE_URL"
    | "NEXT_PUBLIC_SUPABASE_ANON_KEY"
    | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
  >,
  fetchImpl: typeof fetch = fetch,
): Promise<DatabaseStatus> {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return "not_configured";

  try {
    const response = await fetchImpl(new URL("/auth/v1/health", url), {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}
