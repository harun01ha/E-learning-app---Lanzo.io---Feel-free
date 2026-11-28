import { FlaskConical, Lock } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { signInMethods } from "@/lib/auth/methods";
import { signupAllowed } from "@/lib/learn/signup";
import { getViewer, type Viewer } from "@/lib/learn/viewer";

import { getLocale } from "@/lib/i18n/server";

import { BetaSignupForm } from "./beta-signup-form";
import { I18nProvider, Tr } from "./i18n";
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
  const [viewer, locale] = await Promise.all([getViewer(), getLocale()]);
  // Every screen inside speaks the visitor's language.
  return (
    <I18nProvider locale={locale}>
      {viewer ? (
        children(viewer)
      ) : signupAllowed((await headers()).get("user-agent"), process.env) ? (
        <Welcome methods={signInMethods(process.env)} />
      ) : (
        <PrivateBeta next={next} />
      )}
    </I18nProvider>
  );
}

/**
 * Shown on the website to anyone who isn't signed in. They leave their email
 * and get their personal invite link by email (or paste a link they have);
 * the team logs in to the content admin.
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
      data-focus-card
      className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-16"
    >
      <span className="bg-primary-soft text-primary-ink flex size-14 items-center justify-center rounded-2xl">
        {expired ? (
          <Lock className="size-7" aria-hidden="true" />
        ) : (
          <FlaskConical className="size-7" aria-hidden="true" />
        )}
      </span>
      <h1 className="font-display mt-5 text-3xl leading-tight font-bold">
        <Tr>
          {expired
            ? "This invite link doesn't work"
            : "Want to be a beta tester?"}
        </Tr>
      </h1>
      <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
        <Tr>
          {expired
            ? "It may have been replaced by a new one. Leave your email and we'll send you a fresh link."
            : "Lanzo is in private testing before it opens on iPhone. Leave your email and we'll send you a personal link to start testing today."}
        </Tr>
      </p>
      <BetaSignupForm />
      <div className="text-muted-foreground mt-8 flex items-center gap-3 text-sm">
        <span className="bg-border h-px flex-1" aria-hidden="true" />
        <Tr>Already have your link?</Tr>
        <span className="bg-border h-px flex-1" aria-hidden="true" />
      </div>
      <InviteLinkForm label="Paste your beta link here" />
      <Link
        href="/"
        className="text-muted-foreground focus-visible:ring-ring/50 mt-4 inline-flex h-11 items-center justify-center rounded-full text-sm outline-none focus-visible:ring-[3px]"
      >
        <Tr>Go to the home page</Tr>
      </Link>
      <div className="text-muted-foreground flex justify-center gap-2 text-sm">
        <Link
          href={`/admin/login?redirect=${encodeURIComponent(next)}`}
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
        >
          <Tr>Team login</Tr>
        </Link>
        <span aria-hidden="true" className="self-center">
          ·
        </span>
        <Link
          href="/privacy"
          className="focus-visible:ring-ring/50 inline-flex h-11 items-center rounded-full px-2 outline-none focus-visible:ring-[3px]"
        >
          <Tr>Privacy</Tr>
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
