import { NextResponse, type NextRequest } from "next/server";

import { newInviteToken } from "@/cms/collections/testers";
import { clientIp, currentTester } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { makeLimiter, signupAllowed } from "@/lib/learn/signup";
import {
  sessionValue,
  TESTER_COOKIE,
  TESTER_COOKIE_MAX_AGE,
} from "@/lib/learn/tester-session";

// Phones on the same mobile network, office or school wifi often share one
// internet address, so the brake is generous: it only stops scripts.
const allow = makeLimiter(40);

// "Get started" in the iPhone app: makes a new account on the spot (no
// email, no password) and signs this phone in. The account's secret link
// (Profile > Use Lanzo on another phone) signs other phones in.
export async function POST(request: NextRequest) {
  // Already signed in on this browser (for example answering the home
  // page's first quiz question again): keep that account, never a second one.
  if (await currentTester()) return NextResponse.json({ ok: true });
  if (!signupAllowed(request.headers.get("user-agent"), process.env))
    return NextResponse.json({ error: "invite-only" }, { status: 403 });
  if (!allow(clientIp(request.headers)))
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
