import { NextResponse, type NextRequest } from "next/server";

import { currentTester } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { addReview, listReviews, reviewInput } from "@/lib/reviews";

// The request board at /review. GET lists the posts; POST adds one. Posting
// needs a Lanzo account (the cookie from the app); reading doesn't.

export async function GET(request: NextRequest) {
  const sort =
    request.nextUrl.searchParams.get("sort") === "new" ? "new" : "top";
  const tester = await currentTester();
  const items = await listReviews(await cms(), tester?.id ?? null, sort);
  return NextResponse.json(
    { items, signedIn: Boolean(tester) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const tester = await currentTester();
  if (!tester) return NextResponse.json({ error: "sign-in" }, { status: 401 });
  const parsed = reviewInput.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success)
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  const result = await addReview(await cms(), tester.id, parsed.data);
  if (!result.ok) return NextResponse.json(result, { status: 429 });
  return NextResponse.json(result);
}
