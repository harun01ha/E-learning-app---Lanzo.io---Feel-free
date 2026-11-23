import { Lock } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { signInMethods } from "@/lib/auth/methods";
import { signupAllowed } from "@/lib/learn/signup";
import { getViewer, type Viewer } from "@/lib/learn/viewer";

import { InviteLinkForm } from "./invite-link-form";
import { Welcome } from "./welcome";

/**
 * Shows its content only to signed-in people: members and the team. Someone
 * new sees the Welcome screen in the iPhone app (one tap makes an account),
 * or the private-beta screen on the website.
 */
export async function Gate({
  children,
  next,
}: {
  children: (viewer: Viewer) => ReactNode;
  next: string;
}) {
  const viewer = await getViewer();
  if (!viewer)
    return signupAllowed((await headers()).get("user-agent"), process.env) ? (
      <Welcome methods={signInMethods(process.env)} />
    ) : (
      <PrivateBeta next={next} />
    );
  return children(viewer);
}

/**
 * Shown to anyone who isn't signed in. Friends get in through their personal
 * invite link; the team logs in to the content admin.
 */
export function PrivateBeta({
  next = "/learn",
  expired = false,
}: {
  next?: string;
  expired?: boolean;
}) {
  return (
    <main
      data-locked
      className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-16"
    >
      <span className="bg-primary-soft text-primary-ink flex size-14 items-center justify-center rounded-2xl">
        <Lock className="size-7" aria-hidden="true" />
      </span>
      <h1 className="font-display mt-5 text-3xl leading-tight font-bold">
        {expired
          ? "This invite link doesn't work"
          : "Lanzo is in private testing"}
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        {expired
          ? "It may have been replaced by a new one. Ask the person who invited you to send your link again."
          : "Friends who test the app get a personal invite link. Open it, or paste it below, and you're in."}
      </p>
      <InviteLinkForm />
      <Link
        href="/"
        className="text-muted-foreground focus-visible:ring-ring/50 mt-4 inline-flex h-11 items-center justify-center rounded-full text-sm outline-none focus-visible:ring-[3px]"
      >
        Go to the home page
      </Link>
      <div className="text-muted-foreground flex justify-center gap-2 text-sm">
        <Link
          href={`/admin/login?redirect=${encodeURIComponent(next)}`}
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
        >
          Team login
        </Link>
        <span aria-hidden="true" className="self-center">
          ·
        </span>
        <Link
          href="/privacy"
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
        >
          Privacy
        </Link>
      </div>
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
