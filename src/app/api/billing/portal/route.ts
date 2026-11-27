import { NextResponse, type NextRequest } from "next/server";

import { paddleConfig, portalUrl } from "@/lib/billing/paddle";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// "Manage or cancel" for website members: sends them to Paddle's own page
// (change card, receipts, cancel), with a link that works once.
export async function GET(request: NextRequest) {
  const back = new URL("/learn/profile", request.url);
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
  const url =
    tester?.paddleCustomerId &&
    (await portalUrl(
      config,
      tester.paddleCustomerId,
      tester.paddleSubscriptionId ?? null,
    ));
  if (!url) {
    back.searchParams.set("billing", "unavailable");
    return NextResponse.redirect(back);
  }
  return NextResponse.redirect(url);
}
