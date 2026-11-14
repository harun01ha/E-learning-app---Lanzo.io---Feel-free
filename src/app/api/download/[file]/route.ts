import { NextResponse, type NextRequest } from "next/server";

import {
  attachmentHeader,
  DOWNLOAD_HEADER,
  downloadKey,
} from "@/lib/learn/download-key";
import { loadPacks } from "@/lib/learn/packs";
import { getViewer } from "@/lib/learn/viewer";

// Hands a toolkit pack file to a signed-in learner (an invited tester or the
// team), named simply after its title, for example "Brand outreach
// tracker.xlsx". Visitors who aren't signed in get nothing: the files are
// a reward for doing the steps.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ file: string }> },
) {
  const viewer = await getViewer();
  if (!viewer)
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });

  const { file } = await params;
  const wanted = `/api/download/${encodeURIComponent(file)}`;
  const item = (await loadPacks())
    .flatMap((p) => p.items)
    .find((i) => i.url === wanted);
  if (!item)
    return NextResponse.json({ error: "No such file" }, { status: 404 });

  // The file itself comes from the media library, which only hands
  // non-image files to the admin or to this route (it sends a key made from
  // the server secret).
  const source = await fetch(
    new URL(`/api/media/file/${encodeURIComponent(file)}`, request.url),
    { headers: { [DOWNLOAD_HEADER]: downloadKey() }, cache: "no-store" },
  );
  if (!source.ok || !source.body)
    return NextResponse.json(
      { error: "The file isn't available right now" },
      { status: 502 },
    );

  return new Response(source.body, {
    headers: {
      "Content-Type":
        source.headers.get("content-type") ?? "application/octet-stream",
      "Content-Disposition": attachmentHeader(item.filename),
      ...(source.headers.get("content-length")
        ? { "Content-Length": source.headers.get("content-length")! }
        : {}),
      // Private: never kept by shared caches or the app's offline copy.
      "Cache-Control": "private, no-store",
    },
  });
}
