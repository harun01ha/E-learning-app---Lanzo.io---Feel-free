import { NextResponse, type NextRequest } from "next/server";

import {
  changeSubscriptionPrice,
  fetchSubscription,
  memberIdOf,
  membershipFromPaddle,
  paddleConfig,
  planOfPrice,
  planSwitchTargets,
  type WebPlanId,
} from "@/lib/billing/paddle";
import { syncPaddleSubscription } from "@/lib/billing/web";
import { accessFlags } from "@/lib/learn/access";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// Switches a website member between monthly and yearly. Without `confirm`
// it only asks Paddle what would be charged today, so the member sees the
// amount before agreeing. Never trusts the browser about the current plan:
// it reads the subscription from Paddle and checks it is theirs.
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin)
    return NextResponse.json({ error: "bad-origin" }, { status: 403 });
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  const config = paddleConfig(process.env);
  if (!config || !accessFlags(process.env).payments)
    return NextResponse.json({ error: "off" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as {
    plan?: string;
    confirm?: boolean;
  } | null;
  const plan = body?.plan as WebPlanId | undefined;
  const priceId = plan ? config.prices[plan] : null;
  if (!plan || !priceId)
    return NextResponse.json({ error: "bad-plan" }, { status: 400 });

  const payload = await cms();
  const tester = await payload
    .findByID({
      collection: "testers",
      id: viewer.id,
      depth: 0,
      disableErrors: true,
      overrideAccess: true,
    })
    .catch(() => null);
  const subId = tester?.paddleSubscriptionId;
  const sub = subId ? await fetchSubscription(config, subId) : null;
  if (!sub || memberIdOf(sub) !== viewer.id)
    return NextResponse.json({ error: "no-subscription" }, { status: 409 });
  const current = planOfPrice(config, sub.items?.[0]?.price?.id);
  const status = membershipFromPaddle(sub, config).billingStatus;
  if (!planSwitchTargets(current, status).includes(plan))
    return NextResponse.json({ error: "not-allowed" }, { status: 409 });

  const result = await changeSubscriptionPrice(
    config,
    sub.id,
    priceId,
    !body?.confirm,
  );
  if (!result) return NextResponse.json({ error: "provider" }, { status: 502 });
  if (body?.confirm)
    await syncPaddleSubscription(payload, config, sub.id, viewer.id).catch(
      () => null,
    );
  return NextResponse.json({ ok: true, ...result });
}
