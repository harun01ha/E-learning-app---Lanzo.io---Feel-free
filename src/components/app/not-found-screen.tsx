import Link from "next/link";

import { Shark } from "./shark";
import { Tr } from "./i18n";

/**
 * "Page not found" in Lanzo's style: the shark, a plain sentence and a way
 * back, instead of the browser's bare 404.
 */
export function NotFoundScreen({
  home = "/learn",
  homeLabel = "Back to Home",
}: {
  home?: string;
  homeLabel?: string;
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 pt-16 pb-28">
      <Shark
        moment="error"
        pose="thinking"
        line="Hmm, I can't find that page."
        size="lg"
        layout="stack"
      />
      <h1 className="font-display mt-6 text-center text-2xl font-bold">
        <Tr>Page not found</Tr>
      </h1>
      <p className="text-muted-foreground mt-2 text-center text-base">
        <Tr>The link may be old or have a typo. Your progress is safe.</Tr>
      </p>
      <Link
        href={home}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-8 inline-flex h-12 items-center justify-center rounded-full px-5 font-semibold outline-none focus-visible:ring-[3px]"
      >
        <Tr>{homeLabel}</Tr>
      </Link>
      {home === "/learn" && (
        <Link
          href="/learn/routes"
          className="bg-card focus-visible:ring-ring/50 mt-3 inline-flex h-12 items-center justify-center rounded-full border px-5 font-semibold outline-none focus-visible:ring-[3px]"
        >
          <Tr>Explore routes</Tr>
        </Link>
      )}
    </main>
  );
}
