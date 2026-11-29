import { NextResponse, type NextRequest } from "next/server";

import { paddleConfig, portalUrls } from "@/lib/billing/paddle";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// Billing links for website members: a one-time link to the payments
// provider's page. ?to=cancel opens the cancel step, ?to=payment the card
// update; anything else the overview (receipts, card, cancel).
export async function GET(request: NextRequest) {
  const back = new URL("/learn/profile#billing", request.url);
  const config = paddleConfig(process.env);
  const viewer = await getViewer();
  if (!config || !viewer || viewer.kind !== "tester")
    return NextResponse.redirect(back);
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
  const links =
    tester?.paddleCustomerId &&
    (await portalUrls(
      config,
      tester.paddleCustomerId,
      tester.paddleSubscriptionId ?? null,
    ));
  const to = request.nextUrl.searchParams.get("to");
  const url = links
    ? ((to === "cancel"
        ? links.cancel
        : to === "payment"
          ? links.payment
          : null) ?? links.overview)
    : null;
  if (!url) {
    back.searchParams.set("billing", "unavailable");
    return NextResponse.redirect(back);
  }
  return NextResponse.redirect(url);
}
