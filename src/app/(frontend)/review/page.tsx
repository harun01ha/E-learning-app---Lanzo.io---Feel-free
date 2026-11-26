import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { ReviewBoard } from "@/components/review/review-board";
import { currentTester } from "@/lib/auth/session";
import { cms } from "@/lib/learn/payload";
import { listReviews } from "@/lib/reviews";

export const metadata = {
  title: "Requests and reviews",
  description:
    "Tell us what you want from Lanzo, and vote for the requests you agree with.",
};

async function Board() {
  const tester = await currentTester();
  const items = await listReviews(await cms(), tester?.id ?? null, "top");
  return (
    <ReviewBoard
      initial={items}
      signedIn={Boolean(tester)}
      suggestedName={tester?.name?.trim().split(/\s+/)[0] ?? ""}
    />
  );
}

export default function ReviewPage() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 pt-6 pb-16">
      <Link
        href="/learn/profile"
        className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Lanzo
      </Link>
      <h1 className="font-display mt-3 text-3xl leading-tight font-bold">
        Requests and reviews
      </h1>
      <p className="text-muted-foreground mt-2 text-lg leading-relaxed">
        Tell us what you want from Lanzo, or what you think of it. Vote for the
        posts you agree with: the most-voted ones get built first.
      </p>
      <Suspense
        fallback={
          <div className="mt-8 space-y-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="bg-muted h-24 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        }
      >
        <Board />
      </Suspense>
    </main>
  );
}
