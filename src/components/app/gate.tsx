import { Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { getViewer, type Viewer } from "@/lib/learn/viewer";

/**
 * Shows its content only to people allowed into the private beta. Until
 * student sign-in exists, that means people logged in to the content admin.
 */
export async function Gate({
  children,
  next,
}: {
  children: (viewer: Viewer) => ReactNode;
  next: string;
}) {
  const viewer = await getViewer();
  if (!viewer) return <PrivateBeta next={next} />;
  return children(viewer);
}

function PrivateBeta({ next }: { next: string }) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-16">
      <span className="bg-primary-soft text-primary-ink flex size-14 items-center justify-center rounded-2xl">
        <Lock className="size-7" aria-hidden="true" />
      </span>
      <h1 className="font-display mt-5 text-3xl leading-tight font-bold">
        The app is in private testing
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        We&apos;re checking every lesson before friends start testing. Testers
        will get an invite by email.
      </p>
      <Link
        href={`/admin/login?redirect=${encodeURIComponent(next)}`}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-8 inline-flex h-13 items-center justify-center rounded-full px-6 font-semibold outline-none focus-visible:ring-[3px]"
      >
        Team login
      </Link>
      <Link
        href="/"
        className="text-muted-foreground focus-visible:ring-ring/50 mt-2 inline-flex h-11 items-center justify-center rounded-full text-sm outline-none focus-visible:ring-[3px]"
      >
        Back to the home page
      </Link>
    </main>
  );
}

/** Calm placeholder while a screen loads. */
export function ScreenSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-xl animate-pulse space-y-4 px-4 pt-6"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="bg-muted h-8 w-2/3 rounded-xl" />
      <div className="bg-muted h-40 rounded-3xl" />
      <div className="bg-muted h-24 rounded-3xl" />
      <div className="bg-muted h-24 rounded-3xl" />
    </div>
  );
}
