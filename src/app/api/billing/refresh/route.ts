import { NextResponse } from "next/server";

import { syncMembership } from "@/lib/billing/sync";
import { getViewer } from "@/lib/learn/viewer";

// Called by the app right after a purchase or "Restore purchases": checks
// with RevenueCat (never trusts the phone) and saves the membership.
export async function POST() {
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  const ok = await syncMembership(viewer.id);
  if (!ok) return NextResponse.json({ error: "not-checked" }, { status: 503 });
  const fresh = await getViewer();
  return NextResponse.json({ premium: fresh?.access.premium ?? false });
}
