import { timingSafeEqual } from "crypto";

import { NextResponse, type NextRequest } from "next/server";

import { testerIdFrom } from "@/lib/billing/revenuecat";
import { syncMembership } from "@/lib/billing/sync";

// RevenueCat calls this on every purchase, renewal, cancellation and end.
// It must send the secret set in REVENUECAT_WEBHOOK_AUTH as its
// Authorization header. We don't read the event's details: we ask RevenueCat
// for the member's current state, so events arriving late or twice are fine.
function authorised(request: NextRequest) {
  const want = process.env.REVENUECAT_WEBHOOK_AUTH;
  const got = request.headers.get("authorization") ?? "";
  if (!want) return false;
  const a = Buffer.from(got.replace(/^Bearer\s+/i, ""));
  const b = Buffer.from(want.replace(/^Bearer\s+/i, ""));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!authorised(request))
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  const body = (await request.json().catch(() => null)) as {
    event?: {
      app_user_id?: string;
      original_app_user_id?: string;
      aliases?: string[];
      transferred_to?: string[];
      transferred_from?: string[];
    };
  } | null;
  const e = body?.event;
  const ids = new Set(
    [
      e?.app_user_id,
      e?.original_app_user_id,
      ...(e?.aliases ?? []),
      ...(e?.transferred_to ?? []),
      ...(e?.transferred_from ?? []),
    ]
      .map(testerIdFrom)
      .filter((x): x is string => Boolean(x)),
  );
  for (const id of ids) await syncMembership(id);
  return NextResponse.json({ ok: true, members: ids.size });
}
