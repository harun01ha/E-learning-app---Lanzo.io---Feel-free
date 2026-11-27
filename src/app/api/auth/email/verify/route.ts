import { sql, type PostgresAdapter } from "@payloadcms/db-postgres";
import { NextResponse, type NextRequest } from "next/server";

import { signInWith } from "@/lib/auth/account";
import { CODE_MAX_ATTEMPTS, hashCode, sameHash } from "@/lib/auth/codes";
import { cleanEmail } from "@/lib/auth/methods";
import { clientIp, currentTester, setSession } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { makeLimiter, signupAllowed } from "@/lib/learn/signup";

// A brake on guessing from one address (on top of the 5 tries per code).
const perIp = makeLimiter(30, 10 * 60_000);

// Step 2 of email sign-in: checks the code, then signs in or saves the account.
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    code?: unknown;
  } | null;
  const email = cleanEmail(body?.email);
  const code =
    typeof body?.code === "string" ? body.code.replace(/\D/g, "") : "";
  if (!email || code.length !== 6)
    return NextResponse.json({ error: "code" }, { status: 400 });
  if (!perIp(clientIp(request.headers)))
    return NextResponse.json({ error: "too-many" }, { status: 429 });

  const payload = await cms();
  const { docs } = await payload.find({
    collection: "sign-in-codes",
    where: { email: { equals: email } },
    sort: "-createdAt",
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const row = docs[0];
  if (!row || Date.parse(row.expiresAt) < Date.now())
    return NextResponse.json({ error: "expired" }, { status: 400 });
  // Each try is counted in one database step before the code is checked,
  // so many guesses sent at the same moment can't slip past the limit.
  const counted = await (payload.db as unknown as PostgresAdapter).drizzle
    .execute(
      sql`UPDATE "payload"."sign_in_codes" SET "attempts" = COALESCE("attempts", 0) + 1 WHERE "id" = ${row.id} AND COALESCE("attempts", 0) < ${CODE_MAX_ATTEMPTS} RETURNING "id"`,
    )
    .then((r) => r.rows.length > 0);
  if (!counted)
    return NextResponse.json({ error: "too-many" }, { status: 429 });
  const ok = sameHash(
    row.codeHash,
    hashCode(email, code, process.env.PAYLOAD_SECRET ?? ""),
  );
  if (!ok) return NextResponse.json({ error: "code" }, { status: 400 });
  await payload.delete({
    collection: "sign-in-codes",
    id: row.id,
    overrideAccess: true,
  });

  const result = await signInWith(
    { method: "email", sub: null, email, name: null },
    await currentTester(),
    signupAllowed(request.headers.get("user-agent"), process.env),
  );
  if ("error" in result)
    return NextResponse.json({ error: result.error }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  setSession(response, result.tester);
  return response;
}
