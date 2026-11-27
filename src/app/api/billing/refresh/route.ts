import { NextResponse, type NextRequest } from "next/server";

import {
  fetchTransaction,
  memberIdOf,
  paddleConfig,
} from "@/lib/billing/paddle";
import { syncMembership } from "@/lib/billing/sync";
import { syncPaddleSubscription } from "@/lib/billing/web";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// Called right after a purchase or "Restore purchases". Never trusts the
// device: in the iPhone app it asks RevenueCat (Apple); after a website
// checkout it asks Paddle about the payment, which must belong to this
// member, so Premium opens without waiting for Paddle's webhook.
export async function POST(request: NextRequest) {
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });

  const body = (await request.json().catch(() => null)) as {
    transactionId?: string;
  } | null;
  const config = paddleConfig(process.env);
  let ok = false;
  if (body?.transactionId && config) {
    const txn = await fetchTransaction(config, body.transactionId);
    if (txn?.subscription_id && memberIdOf(txn) === viewer.id)
      ok = Boolean(
        await syncPaddleSubscription(
          await cms(),
          config,
          txn.subscription_id,
          viewer.id,
        ),
      );
  } else ok = await syncMembership(viewer.id);

  if (!ok) return NextResponse.json({ error: "not-checked" }, { status: 503 });
  const fresh = await getViewer();
  return NextResponse.json({ premium: fresh?.access.premium ?? false });
}
