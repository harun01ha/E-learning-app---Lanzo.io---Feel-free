import { NextResponse } from "next/server";

import { getViewer } from "@/lib/learn/viewer";
import { cms } from "@/lib/learn/payload";
import { isStaffEmail } from "@/lib/staff";

// "I still have the app open": the app sends this about once a minute while
// it is on screen, so the admin can show who is signed in right now. Writes
// at most once a minute per person, and only the "last seen" time.

const noStore = { "Cache-Control": "no-store" };
const MIN_GAP_MS = 50_000;

export async function POST() {
  const viewer = await getViewer();
  if (!viewer) return new Response(null, { status: 204, headers: noStore });
  // The team (admin login or their own test accounts) is never counted, and
  // the app also stops counting their browser in visitor stats.
  const staff = viewer.kind === "team" || isStaffEmail(viewer.email);
  if (!staff) {
    const payload = await cms();
    const me = await payload
      .findByID({
        collection: "testers",
        id: viewer.id,
        depth: 0,
        disableErrors: true,
        overrideAccess: true,
        select: { lastSeenAt: true },
      })
      .catch(() => null);
    const last = me?.lastSeenAt ? Date.parse(me.lastSeenAt) : 0;
    if (me && Date.now() - last > MIN_GAP_MS)
      await payload
        .update({
          collection: "testers",
          id: viewer.id,
          data: { lastSeenAt: new Date().toISOString() },
          depth: 0,
          overrideAccess: true,
          select: { lastSeenAt: true },
        })
        .catch(() => null);
  }
  return NextResponse.json({ staff }, { headers: noStore });
}
