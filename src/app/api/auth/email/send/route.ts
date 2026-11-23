import { NextResponse, type NextRequest } from "next/server";

import { CODE_TTL_MS, codeEmail, hashCode, newCode } from "@/lib/auth/codes";
import { cleanEmail, signInMethods } from "@/lib/auth/methods";
import { clientIp } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { makeLimiter } from "@/lib/learn/signup";

const perIp = makeLimiter(10);
const perEmail = makeLimiter(5);

// Step 1 of email sign-in: sends a 6-digit code to the address.
export async function POST(request: NextRequest) {
  if (!signInMethods(process.env).email)
    return NextResponse.json({ error: "off" }, { status: 404 });
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
  } | null;
  const email = cleanEmail(body?.email);
  if (!email) return NextResponse.json({ error: "email" }, { status: 400 });
  if (!perIp(clientIp(request.headers)) || !perEmail(email))
    return NextResponse.json({ error: "too-many" }, { status: 429 });

  const payload = await cms();
  const code = newCode();
  // One live code per address: older ones stop working.
  await payload.delete({
    collection: "sign-in-codes",
    where: { email: { equals: email } },
    overrideAccess: true,
  });
  await payload.create({
    collection: "sign-in-codes",
    data: {
      email,
      codeHash: hashCode(email, code, process.env.PAYLOAD_SECRET ?? ""),
      expiresAt: new Date(Date.now() + CODE_TTL_MS).toISOString(),
      attempts: 0,
    },
    overrideAccess: true,
  });
  try {
    await payload.sendEmail({ to: email, ...codeEmail(code) });
  } catch {
    return NextResponse.json({ error: "send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
