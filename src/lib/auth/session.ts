// Server only.
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";

import { cms } from "@/lib/learn/payload";
import {
  linkFingerprint,
  readSession,
  sessionValue,
  TESTER_COOKIE,
  TESTER_COOKIE_MAX_AGE,
} from "@/lib/learn/tester-session";
import type { Tester } from "@/payload-types";

/** The account this phone is signed in to, or null. */
export async function currentTester(): Promise<Tester | null> {
  const session = readSession((await cookies()).get(TESTER_COOKIE)?.value);
  if (!session) return null;
  const payload = await cms();
  const tester = await payload
    .findByID({
      collection: "testers",
      id: session.testerId,
      depth: 0,
      disableErrors: true,
      overrideAccess: true,
    })
    .catch(() => null);
  if (
    !tester?.active ||
    !tester.token ||
    linkFingerprint(tester.token) !== session.fingerprint
  )
    return null;
  return tester;
}

/** Signs this phone in to the account. */
export function setSession(response: NextResponse, tester: Tester) {
  response.cookies.set(TESTER_COOKIE, sessionValue(tester.id, tester.token!), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TESTER_COOKIE_MAX_AGE,
  });
}

/** The caller's address, for rate limits. */
export function clientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headers.get("x-real-ip") ??
    "local"
  );
}
