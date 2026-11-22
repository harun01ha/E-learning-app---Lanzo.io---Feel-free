import { NextResponse, type NextRequest } from "next/server";

import { newInviteToken } from "@/cms/collections/testers";
import { cms } from "@/lib/learn/payload";
import { makeLimiter, signupAllowed } from "@/lib/learn/signup";
import {
  sessionValue,
  TESTER_COOKIE,
  TESTER_COOKIE_MAX_AGE,
} from "@/lib/learn/tester-session";

const allow = makeLimiter();

// "Get started" in the iPhone app: makes a new account on the spot (no
// email, no password) and signs this phone in. The account's secret link
// (Profile > Use Lanzo on another phone) signs other phones in.
export async function POST(request: NextRequest) {
  if (!signupAllowed(request.headers.get("user-agent"), process.env))
    return NextResponse.json({ error: "invite-only" }, { status: 403 });
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";
  if (!allow(ip))
    return NextResponse.json({ error: "too-many" }, { status: 429 });
  const payload = await cms();
  const token = newInviteToken();
  const tester = await payload.create({
    collection: "testers",
    data: {
      source: "app",
      active: true,
      plan: "free",
      token,
      lastSignIn: new Date().toISOString(),
    },
    overrideAccess: true,
    depth: 0,
  });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(TESTER_COOKIE, sessionValue(tester.id, token), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TESTER_COOKIE_MAX_AGE,
  });
  return response;
}
