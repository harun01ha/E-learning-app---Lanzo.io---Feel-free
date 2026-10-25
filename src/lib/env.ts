import { z } from "zod";

/**
 * Environment variables, validated once at startup.
 *
 * Rules:
 * - Only variables prefixed NEXT_PUBLIC_ may reach the browser.
 * - Secret keys (Supabase service role, Stripe secret, webhook secrets) are
 *   added to `serverSchema` only and must never be imported by client code.
 * - Every variable here must also be listed in .env.example.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

const serverSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

export type PublicEnv = z.infer<typeof publicSchema>;
export type ServerEnv = z.infer<typeof serverSchema>;

export function parsePublicEnv(source: Record<string, string | undefined>) {
  return publicSchema.parse({
    NEXT_PUBLIC_SITE_URL: source.NEXT_PUBLIC_SITE_URL || undefined,
  });
}

export function parseServerEnv(source: Record<string, string | undefined>) {
  return serverSchema.parse({ NODE_ENV: source.NODE_ENV || undefined });
}

export const publicEnv: PublicEnv = parsePublicEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
