import { NextResponse } from "next/server";

import { TESTER_COOKIE } from "@/lib/learn/tester-session";

// Signs this phone out. Called with fetch, then the app reloads at /learn
// (the welcome screen). No redirect: inside the iPhone app a form post that
// lands on another page was opened in Safari as a "download".
export function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(TESTER_COOKIE);
  return response;
}
