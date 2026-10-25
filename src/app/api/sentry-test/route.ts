import { connection } from "next/server";

// Temporary: throws on purpose so we can confirm Sentry receives errors.
// Remove once the first error shows up in Sentry.
export async function GET() {
  await connection();
  throw new Error("Sentry test error: this is expected, not a real problem");
}
