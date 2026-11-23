import { NextResponse, type NextRequest } from "next/server";

import { signInWith } from "@/lib/auth/account";
import { verifyApple, verifyGoogle, type Identity } from "@/lib/auth/identity";
import { currentTester, setSession } from "@/lib/auth/session";
import { signupAllowed } from "@/lib/learn/signup";

// Sign in with Apple or Google: the app sends the token the provider gave it,
// we check it with the provider's public keys, then sign in or save.
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    provider?: unknown;
    idToken?: unknown;
    name?: unknown;
  } | null;
  const token = typeof body?.idToken === "string" ? body.idToken : "";
  if (!token || token.length > 8000)
    return NextResponse.json({ error: "token" }, { status: 400 });

  let id: Identity;
  try {
    if (body?.provider === "apple") id = await verifyApple(token, process.env);
    else if (body?.provider === "google")
      id = await verifyGoogle(token, process.env);
    else return NextResponse.json({ error: "provider" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "token" }, { status: 401 });
  }
  // Apple shares the name only once, from the phone, not in the token.
  if (!id.name && typeof body?.name === "string")
    id.name = body.name.trim().slice(0, 60) || null;

  const result = await signInWith(
    id,
    await currentTester(),
    signupAllowed(request.headers.get("user-agent"), process.env),
  );
  if ("error" in result)
    return NextResponse.json({ error: result.error }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  setSession(response, result.tester);
  return response;
}
