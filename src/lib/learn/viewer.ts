import { headers } from "next/headers";
import { connection } from "next/server";

import { cms } from "./payload";

export type Viewer = { name: string | null; email: string };

/**
 * Who is looking at the student app. Until student sign-in arrives (next
 * milestone), only people logged in to the content admin can open it, so
 * the lessons stay private while they are reviewed.
 */
export async function getViewer(): Promise<Viewer | null> {
  // Login checks compare times, so they only ever run at request time.
  await connection();
  const requestHeaders = await headers();
  const payload = await cms();
  const { user } = await payload.auth({ headers: requestHeaders });
  if (!user) return null;
  return { name: user.name ?? null, email: user.email };
}
