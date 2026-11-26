import { NextResponse, type NextRequest } from "next/server";

import { currentTester } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { toggleVote } from "@/lib/reviews";

// Agree with a post on /review, or take the vote back.
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const tester = await currentTester();
  if (!tester) return NextResponse.json({ error: "sign-in" }, { status: 401 });
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0)
    return NextResponse.json({ error: "not-found" }, { status: 404 });
  const result = await toggleVote(await cms(), id, tester.id);
  if (!result)
    return NextResponse.json({ error: "not-found" }, { status: 404 });
  return NextResponse.json(result);
}
