import { NextResponse, type NextRequest } from "next/server";

import {
  callerIp,
  paddleConfig,
  paddleIps,
  verifySignature,
} from "@/lib/billing/paddle";
import { syncPaddleSubscription } from "@/lib/billing/web";
import { cms } from "@/lib/learn/payload";

// Paddle calls this on every subscription change and completed payment.
// The request is signed with the secret in PADDLE_WEBHOOK_SECRET; anything
// unsigned is refused. We only take the subscription id from the event and
// ask Paddle's API for the current state, so late or repeated events are fine.
export async function POST(request: NextRequest) {
  const config = paddleConfig(process.env);
  if (!config) return NextResponse.json({ error: "off" }, { status: 404 });
  // Only Paddle's own servers may call this (their list, read from Paddle).
  const allowed = await paddleIps(config);
  const ip = callerIp(request.headers);
  if (allowed && (!ip || !allowed.has(ip)))
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const raw = await request.text();
  if (
    !verifySignature(
      raw,
      request.headers.get("paddle-signature"),
      config.webhookSecret,
    )
  )
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });

  let event: {
    event_type?: string;
    data?: { id?: string; subscription_id?: string | null };
  } | null = null;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad-body" }, { status: 400 });
  }
  const type = event?.event_type ?? "";
  const subscriptionId = type.startsWith("subscription.")
    ? event?.data?.id
    : type.startsWith("transaction.")
      ? event?.data?.subscription_id
      : null;
  // Other events (customers, addresses, payouts…) need nothing from us.
  if (!subscriptionId) return NextResponse.json({ ok: true, ignored: type });

  const member = await syncPaddleSubscription(
    await cms(),
    config,
    subscriptionId,
  );
  // A 500 makes Paddle try again later, in case its API was slow just now.
  if (!member && type === "transaction.completed")
    return NextResponse.json({ error: "not-saved" }, { status: 500 });
  return NextResponse.json({ ok: true, saved: Boolean(member) });
}
