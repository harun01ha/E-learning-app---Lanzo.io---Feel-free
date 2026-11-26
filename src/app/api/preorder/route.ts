import { after, connection, NextResponse, type NextRequest } from "next/server";

import { foundingEmail, listEmail, sendQuietly } from "@/lib/emails";
import { cms } from "@/lib/learn/payload";
import { preorderInput, savePreorder, spotsLeft } from "@/lib/preorder";

// The pre-order page's sign-up form. GET tells the page how many founding
// spots are left (a real count, never a made-up number); POST saves an email.

// A light brake against someone sending thousands of emails from one
// connection. It lives in the server's memory, so it is best effort only.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function GET() {
  await connection(); // a live count on every request, never prerendered
  try {
    const left = await spotsLeft(await cms());
    return NextResponse.json(
      { spotsLeft: left },
      { headers: { "Cache-Control": "public, s-maxage=30" } },
    );
  } catch {
    return NextResponse.json({ spotsLeft: null }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (tooMany(ip))
    return NextResponse.json({ error: "too-many" }, { status: 429 });

  const parsed = preorderInput.safeParse(
    await request.json().catch(() => ({})),
  );
  if (!parsed.success)
    return NextResponse.json({ error: "bad-email" }, { status: 400 });

  // A bot filled in the hidden field: pretend it worked and save nothing.
  if (parsed.data.website)
    return NextResponse.json({ kind: "list", spotsLeft: null });

  const country = request.headers.get("x-vercel-ip-country");
  const payload = await cms();
  const result = await savePreorder(
    payload,
    parsed.data,
    country && /^[A-Z]{2}$/.test(country) ? country : null,
    // A confirmation email, sent after the answer so nobody waits for it.
    (saved) =>
      after(() =>
        sendQuietly(
          payload,
          parsed.data.email,
          saved.kind === "founding" ? foundingEmail(saved.spot) : listEmail(),
        ),
      ),
  );
  return NextResponse.json(result);
}
