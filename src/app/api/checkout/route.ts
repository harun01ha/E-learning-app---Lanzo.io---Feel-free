import { NextResponse, type NextRequest } from "next/server";

import { accountRequired } from "@/lib/auth/methods";
import { MEMBER_KEY, paddleConfig, type WebPlanId } from "@/lib/billing/paddle";
import { foundingOpenFor } from "@/lib/billing/web";
import { accessFlags } from "@/lib/learn/access";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// The website's payment step. Off until PAYMENTS_LIVE=on and Paddle's
// settings are in place. It never takes money itself: it tells the page which
// Paddle price to open, with the member's id attached, and Paddle's own
// checkout window takes the card. The membership is saved when Paddle
// confirms it (see /api/billing/paddle and /api/billing/refresh).
export async function POST(request: NextRequest) {
  const config = paddleConfig(process.env);
  if (!accessFlags(process.env).payments || !config)
    return NextResponse.json({ error: "payments-off" }, { status: 404 });

  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  // A saved account (with an email) can be found again on any device, so
  // what they pay for is never lost.
  if (!viewer.saved && accountRequired(process.env))
    return NextResponse.json({ error: "not-saved" }, { status: 403 });
  if (viewer.access.premium)
    return NextResponse.json({ error: "already-premium" }, { status: 409 });

  const body = (await request.json().catch(() => null)) as {
    plan?: string;
  } | null;
  const plan = (["yearly", "monthly", "founding"] as const).find(
    (p) => p === body?.plan,
  ) as WebPlanId | undefined;
  if (!plan) return NextResponse.json({ error: "bad-plan" }, { status: 400 });
  const priceId = config.prices[plan];
  if (!priceId)
    return NextResponse.json({ error: "plan-off" }, { status: 404 });
  if (
    plan === "founding" &&
    !(await foundingOpenFor(await cms(), viewer.email))
  )
    return NextResponse.json({ error: "founding-full" }, { status: 409 });

  // Paddle Retain recognises returning customers by their Paddle id.
  const tester = await (
    await cms()
  )
    .findByID({
      collection: "testers",
      id: viewer.id,
      depth: 0,
      disableErrors: true,
      overrideAccess: true,
    })
    .catch(() => null);
  return NextResponse.json({
    paddleCustomerId: tester?.paddleCustomerId ?? null,
    environment: config.environment,
    clientToken: config.clientToken,
    priceId,
    email: viewer.email,
    customData: { [MEMBER_KEY]: viewer.id },
  });
}
