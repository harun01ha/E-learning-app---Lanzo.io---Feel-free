import { NextResponse } from "next/server";

import { cms } from "@/lib/learn/payload";
import { TESTER_COOKIE } from "@/lib/learn/tester-session";
import { getViewer } from "@/lib/learn/viewer";
import { removeMemberReviews } from "@/lib/reviews";

// Deletes the signed-in member's account and saved progress for good, as
// Apple requires for apps with sign-up. An Apple subscription is cancelled
// in the iPhone's Settings: the app says so before this runs.
export async function POST() {
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  const payload = await cms();
  await payload.delete({
    collection: "learner-progress",
    where: { owner: { equals: `tester:${viewer.id}` } },
    overrideAccess: true,
  });
  await removeMemberReviews(payload, Number(viewer.id));
  await payload.delete({
    collection: "testers",
    id: viewer.id,
    overrideAccess: true,
  });
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(TESTER_COOKIE);
  return response;
}
