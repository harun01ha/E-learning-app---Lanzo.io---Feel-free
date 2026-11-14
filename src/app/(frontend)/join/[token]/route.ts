import { NextResponse, type NextRequest } from "next/server";

import { isLinkPreview } from "@/lib/learn/link-preview";
import { cms } from "@/lib/learn/payload";
import {
  sessionValue,
  TESTER_COOKIE,
  TESTER_COOKIE_MAX_AGE,
} from "@/lib/learn/tester-session";

// A tester's personal invite link. Opening it signs them in on this phone
// and sends them into the app. The link keeps working (WhatsApp previews and
// in-app browsers open it too) until the team makes a new one or switches
// the tester off.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const payload = await cms();
  const found =
    token.length >= 20
      ? await payload.find({
          collection: "testers",
          where: {
            and: [{ token: { equals: token } }, { active: { equals: true } }],
          },
          limit: 1,
          depth: 0,
        })
      : null;
  const tester = found?.docs[0];
  if (!tester) return NextResponse.redirect(new URL("/join", request.url));

  // A WhatsApp or iMessage preview card loads the link too: only a real
  // person opening it counts as "Last opened the link" in the admin. The
  // sign-in below still happens either way, so nobody is ever shut out by
  // a wrong guess.
  if (!isLinkPreview(request.headers))
    await payload.update({
      collection: "testers",
      id: tester.id,
      data: { lastSignIn: new Date().toISOString() },
      depth: 0,
    });

  const response = NextResponse.redirect(new URL("/learn", request.url));
  response.cookies.set(TESTER_COOKIE, sessionValue(tester.id, token), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TESTER_COOKIE_MAX_AGE,
  });
  return response;
}
