import { NextResponse, type NextRequest } from "next/server";

import { TESTER_COOKIE } from "@/lib/learn/tester-session";

// Signs a beta tester out on this phone. Their invite link still works, so
// they can sign back in with it.
export function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.delete(TESTER_COOKIE);
  return response;
}
