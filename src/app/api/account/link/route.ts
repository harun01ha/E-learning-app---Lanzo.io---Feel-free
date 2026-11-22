import { NextResponse, type NextRequest } from "next/server";

import { cms } from "@/lib/learn/payload";
import { getViewer } from "@/lib/learn/viewer";

// The member's own sign-in link, to open Lanzo on another phone.
export async function GET(request: NextRequest) {
  const viewer = await getViewer();
  if (!viewer || viewer.kind !== "tester")
    return NextResponse.json({ error: "signed-out" }, { status: 401 });
  const payload = await cms();
  const tester = await payload.findByID({
    collection: "testers",
    id: viewer.id,
    depth: 0,
    overrideAccess: true,
  });
  const site = (
    process.env.NEXT_PUBLIC_SITE_URL &&
    !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")
      ? process.env.NEXT_PUBLIC_SITE_URL
      : new URL(request.url).origin
  ).replace(/\/$/, "");
  return NextResponse.json(
    { link: `${site}/join/${tester.token}` },
    { headers: { "Cache-Control": "no-store" } },
  );
}
