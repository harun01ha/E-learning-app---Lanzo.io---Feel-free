import { after, NextResponse, type NextRequest } from "next/server";

import { betaInput, betaToken, joinLink } from "@/lib/beta";
import { betaLinkEmail, sendQuietly } from "@/lib/emails";
import { cms } from "@/lib/learn/payload";

// "Want to be a beta tester?" on /learn: emails the person their invite link.
// The answer is the same whether the email was new or known, so the form
// can't be used to find out who has an account.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function tooMany(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (tooMany(ip))
    return NextResponse.json({ error: "too-many" }, { status: 429 });

  const parsed = betaInput.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success)
    return NextResponse.json({ error: "bad-email" }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });
  // The same address asked again and again: stay quiet, don't email.
  if (tooMany(`email:${parsed.data.email}`))
    return NextResponse.json({ ok: true });

  const payload = await cms();
  const token = await betaToken(payload, parsed.data.email);
  if (token)
    after(() =>
      sendQuietly(payload, parsed.data.email, betaLinkEmail(joinLink(token))),
    );
  return NextResponse.json({ ok: true });
}
