"use client";

import { ArrowRight, Map as MapIcon, Rocket, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { SignInMethods } from "@/lib/auth/methods";

import { InviteLinkForm } from "./invite-link-form";
import { SaveAccount } from "./save-account";
import { SharkPose } from "./shark";
import { useT } from "@/components/app/i18n";

const primaryButton =
  "bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-base font-semibold shadow-lg shadow-primary/25 outline-none focus-visible:ring-[3px] disabled:opacity-60 active:scale-[0.98] transition-transform";

/**
 * The first screen of the iPhone app for someone new: one button, no forms.
 * "Get started" makes the account on the spot and opens Home, where the
 * quiz and the routes are both one tap away (Harun, 2026-11-23).
 */
export function Welcome({ methods }: { methods: SignInMethods }) {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [returning, setReturning] = useState(false);
  // Where to land once in: the screen that asked (a route's roadmap from
  // the home page quiz), or Home.
  const [next, setNext] = useState("/learn");
  // After signing out the app opens /learn?signin: straight to log in. The
  // home page quiz opens a roadmap with ?signin the same way.
  useEffect(() => {
    const path = window.location.pathname;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (/^\/learn(\/[\w-]+)*$/.test(path)) setNext(path);
    if (new URLSearchParams(window.location.search).has("signin"))
      setReturning(true);
  }, []);

  const start = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/start", { method: "POST" });
      if (r.status === 429) {
        setError(
          "Lots of people just started from this network. Wait a few minutes and try again.",
        );
        setBusy(false);
        return;
      }
      if (!r.ok) throw new Error(String(r.status));
      // Home first: the learner looks around, then picks the quiz or a route.
      // A full load: every screen must see the new sign-in state.
      window.location.assign(next);
    } catch {
      setError("That didn't work. Check your connection and try again.");
      setBusy(false);
    }
  };

  const anyMethod =
    methods.email || methods.apple || Boolean(methods.google.web);
  if (returning && anyMethod)
    return (
      <SaveAccount
        methods={methods}
        mode="signin"
        next={next}
        onBack={() => setReturning(false)}
      >
        <button
          type="button"
          onClick={start}
          disabled={busy}
          className="text-primary-ink focus-visible:ring-ring/50 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {busy
            ? t("Setting up…")
            : t("New to Lanzo? Start without an account")}
        </button>
        {error && (
          <p role="alert" className="text-mistake-ink text-center text-sm">
            {t(error)}
          </p>
        )}
        <details className="text-muted-foreground text-center text-sm">
          <summary className="inline-flex h-11 cursor-pointer items-center">
            {t("Have a sign-in link instead?")}
          </summary>
          <InviteLinkForm />
        </details>
      </SaveAccount>
    );

  return (
    <main
      data-locked
      data-focus-card
      className="from-primary-soft/70 via-background to-background mx-auto flex w-full max-w-xl flex-1 flex-col bg-gradient-to-b px-5 pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="animate-rise-in flex flex-1 flex-col justify-center text-center">
        <SharkPose
          pose="hello"
          size={168}
          className="mx-auto [@media(max-height:700px)]:!size-28"
        />
        <h1 className="font-display mt-4 text-[2rem] leading-[1.1] font-bold text-balance">
          {t("Build your first online business")}
        </h1>
        <p className="text-muted-foreground mt-3 text-lg text-balance">
          {t("Stop consuming content. Start building, one small step a day.")}
        </p>
        <ul className="mx-auto mt-6 space-y-3 text-left [@media(max-height:700px)]:hidden">
          {[
            [Sparkles, "A 2-minute quiz finds the business that fits you"],
            [MapIcon, "A clear roadmap, one short lesson at a time"],
            [Rocket, "Real actions, from first idea to first sale"],
          ].map(([Icon, text]) => {
            const I = Icon as typeof Sparkles;
            return (
              <li key={text as string} className="flex items-center gap-3">
                <span className="bg-primary-soft text-primary-ink flex size-9 shrink-0 items-center justify-center rounded-xl">
                  <I className="size-4.5" aria-hidden="true" />
                </span>
                <span className="text-base font-medium">
                  {t(text as string)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8">
        {error && (
          <p role="alert" className="text-mistake-ink mb-3 text-center text-sm">
            {t(error)}
          </p>
        )}
        <button
          type="button"
          onClick={start}
          disabled={busy}
          className={primaryButton}
        >
          {busy ? t("Setting up…") : t("Get started")}
          {!busy && <ArrowRight className="size-5" aria-hidden="true" />}
        </button>
        {returning ? (
          <>
            <InviteLinkForm />
            <p className="text-muted-foreground mt-2 text-sm">
              {t(
                'On your other phone: Profile, then "Use Lanzo on another phone", copies this link.',
              )}
            </p>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setReturning(true)}
            className="text-muted-foreground focus-visible:ring-ring/50 mt-2 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-medium outline-none focus-visible:ring-[3px]"
          >
            {t("Log in or create an account")}
          </button>
        )}
        <p className="text-muted-foreground mt-2 text-center text-xs">
          {t("By continuing you agree to the")}{" "}
          <a
            className="underline underline-offset-4"
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          >
            {t("Terms of Use")}
          </a>{" "}
          {t("and")}{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            {t("Privacy")}
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
