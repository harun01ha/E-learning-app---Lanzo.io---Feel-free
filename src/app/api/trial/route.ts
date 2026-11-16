import { NextResponse } from "next/server";

import { accessFlags } from "@/lib/learn/access";
import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// Starts the 7-day free trial for the signed-in learner. Once per account:
// a second call changes nothing. No card and no payment involved.
export async function POST() {
  const viewer = await getViewer();
  if (!viewer)
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  if (!accessFlags(process.env).locks || viewer.access.premium)
    return NextResponse.json({ ok: true, trial: viewer.access.trial });
  if (viewer.kind !== "tester" || viewer.access.trial !== "none")
    return NextResponse.json({ error: "trial-used" }, { status: 409 });
  const payload = await cms();
  await payload.update({
    collection: "testers",
    id: viewer.id,
    data: { trialStartedAt: new Date().toISOString() },
    overrideAccess: true,
  });
  return NextResponse.json({ ok: true, trial: "active" });
}
