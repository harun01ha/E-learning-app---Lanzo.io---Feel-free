/**
 * Database connection settings for Payload (server-only).
 *
 * In production the Supabase <> Vercel integration provides POSTGRES_URL
 * (Supabase's connection pooler, reachable from Vercel over IPv4). It is used
 * for the app and for migrations. Locally, set DATABASE_URL in .env.local.
 */
export type DbConnection = {
  connectionString: string;
  ssl?: { rejectUnauthorized: boolean; ca?: string };
};

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", ""]);

export function resolveDbConnection(
  env: Record<string, string | undefined>,
): DbConnection | null {
  const raw = env.DATABASE_URL || env.POSTGRES_URL;
  if (!raw) return null;

  const url = new URL(raw);
  // We set SSL options ourselves below; a sslmode in the URL would override them.
  url.searchParams.delete("sslmode");
  url.searchParams.delete("supa");
  const connectionString = url.toString();

  if (LOCAL_HOSTS.has(url.hostname) || url.hostname.startsWith("/")) {
    return { connectionString };
  }

  // Supabase signs its certificates with its own authority. With its CA
  // certificate (SUPABASE_DB_CA, public, not a secret) we verify the server;
  // without it the connection is still encrypted but not verified.
  const ca = env.SUPABASE_DB_CA?.replace(/\\n/g, "\n");
  return {
    connectionString,
    ssl: ca ? { rejectUnauthorized: true, ca } : { rejectUnauthorized: false },
  };
}
