"use client";

import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";

import type { SignInMethods } from "@/lib/auth/methods";
import { track } from "@/lib/analytics";

import { isNativeApp, nativeSignIn } from "./native";
import { SharkPose } from "./shark";
import { useT } from "@/components/app/i18n";

const bigButton =
  "focus-visible:ring-ring/50 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-5 text-base font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-60 active:scale-[0.98] transition-transform";

const ERRORS: Record<string, string> = {
  email: "That email doesn't look right. Check it and try again.",
  code: "That code isn't right. Check the email and try again.",
  expired: "That code has expired. Ask for a new one.",
  "too-many": "Too many tries. Wait a few minutes and try again.",
  send: "We couldn't send the email. Try again in a moment.",
  locked: "This account is switched off. Write to us if that's a mistake.",
  "no-account":
    "We couldn't find a Lanzo account for that. Get Lanzo in the iPhone app to create one.",
  failed: "That didn't work. Check your connection and try again.",
};

/**
 * "Save your progress": Apple, Google or an email code. Used before the
 * first lesson (mode "save") and by people coming back (mode "signin").
 * On success the page reloads at `next`, now signed in to the saved account.
 */
export function SaveAccount({
  methods,
  next,
  backHref,
  onBack,
  mode = "save",
  children,
}: {
  methods: SignInMethods;
  next: string;
  backHref?: string;
  onBack?: () => void;
  mode?: "save" | "signin";
  children?: ReactNode;
}) {
  const t = useT();
  const [native, setNative] = useState(false);
  const [step, setStep] = useState<"pick" | "email" | "code">("pick");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNative(isNativeApp());
    if (mode === "save") track("account_prompt_viewed");
  }, [mode]);

  const done = (method: string) => {
    track("account_saved", { method, mode });
    // A full load: every screen must see the saved account.
    window.location.assign(next);
  };

  const post = async (url: string, body: unknown) => {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await r.json().catch(() => ({}))) as { error?: string };
    return r.ok ? null : (data.error ?? "failed");
  };

  const withToken = async (
    provider: "apple" | "google",
    idToken: string,
    name: string | null,
  ) => {
    const err = await post("/api/auth/social", { provider, idToken, name });
    if (err) {
      setError(ERRORS[err] ?? ERRORS.failed);
      setBusy(false);
    } else done(provider);
  };

  const social = async (provider: "apple" | "google") => {
    setBusy(true);
    setError(null);
    const res = await nativeSignIn(provider, methods.google);
    if (res === "cancelled") return setBusy(false);
    if (res === "failed") {
      setError(ERRORS.failed);
      return setBusy(false);
    }
    await withToken(provider, res.idToken, res.name);
  };

  const sendCode = async () => {
    setBusy(true);
    setError(null);
    const err = await post("/api/auth/email/send", { email });
    setBusy(false);
    if (err) return setError(ERRORS[err] ?? ERRORS.failed);
    setStep("code");
  };

  const checkCode = async (value = code) => {
    setBusy(true);
    setError(null);
    const err = await post("/api/auth/email/verify", { email, code: value });
    if (err) {
      setError(ERRORS[err] ?? ERRORS.failed);
      return setBusy(false);
    }
    done("email");
  };

  const showApple = native && methods.apple;
  const showGoogle = native
    ? Boolean(methods.google.ios)
    : Boolean(methods.google.web);

  return (
    <main
      data-locked
      data-focus-card
      className="from-primary-soft/70 via-background to-background mx-auto flex w-full max-w-xl flex-1 flex-col bg-gradient-to-b px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      {backHref && step === "pick" && (
        <Link
          href={backHref}
          className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 w-fit items-center gap-1.5 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Not now")}
        </Link>
      )}
      {(step !== "pick" || onBack) && (
        <button
          type="button"
          onClick={() => {
            if (step === "pick") return onBack?.();
            setStep(step === "code" ? "email" : "pick");
            setError(null);
          }}
          className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 w-fit items-center gap-1.5 rounded-full px-2 text-sm font-medium outline-none focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("Back")}
        </button>
      )}

      <div className="animate-rise-in flex flex-1 flex-col justify-center text-center">
        <SharkPose
          pose={mode === "save" ? "pack" : "hello"}
          size={140}
          className="mx-auto [@media(max-height:700px)]:!size-24"
        />
        <h1 className="font-display mt-4 text-[1.85rem] leading-[1.1] font-bold text-balance">
          {step === "code"
            ? t("Check your email")
            : mode === "save"
              ? t("Save your progress")
              : t("Log in or sign up")}
        </h1>
        <p className="text-muted-foreground mt-3 text-lg text-balance">
          {step === "code"
            ? t("We sent a 6-digit code to {email}.", { email })
            : mode === "save"
              ? t(
                  "Create your free account to start your route. Your quiz result and every lesson you finish are kept, on any phone.",
                )
              : t(
                  "Already have an account? We open it. New here? We create one for you, free.",
                )}
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {error && (
          <p role="alert" className="text-mistake-ink text-center text-sm">
            {t(error)}
          </p>
        )}

        {step === "pick" && (
          <>
            {showApple && (
              <button
                type="button"
                disabled={busy}
                onClick={() => social("apple")}
                className={`${bigButton} bg-foreground text-background`}
              >
                <AppleLogo />
                {t("Continue with Apple")}
              </button>
            )}
            {showGoogle &&
              (native ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => social("google")}
                  className={`${bigButton} bg-card border`}
                >
                  <GoogleLogo />
                  {t("Continue with Google")}
                </button>
              ) : (
                <GoogleWebButton
                  clientId={methods.google.web!}
                  onToken={(token) => {
                    setBusy(true);
                    setError(null);
                    void withToken("google", token, null);
                  }}
                />
              ))}
            {methods.email && (
              <button
                type="button"
                disabled={busy}
                onClick={() => setStep("email")}
                className={`${bigButton} bg-card border`}
              >
                <Mail className="size-5" aria-hidden="true" />
                {t("Continue with email")}
              </button>
            )}
          </>
        )}

        {step === "email" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendCode();
            }}
          >
            <label htmlFor="email" className="sr-only">
              {t("Your email")}
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoFocus
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("you@example.com")}
              className="bg-card focus-visible:ring-ring/50 h-14 w-full rounded-2xl border px-4 text-base outline-none focus-visible:ring-[3px]"
            />
            <button
              type="submit"
              disabled={busy || !email}
              className={`${bigButton} bg-primary text-primary-foreground mt-3`}
            >
              {busy ? t("Sending…") : t("Send me a code")}
            </button>
          </form>
        )}

        {step === "code" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void checkCode();
            }}
          >
            <label htmlFor="code" className="sr-only">
              {t("6-digit code")}
            </label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              maxLength={6}
              value={code}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                setCode(v);
                if (v.length === 6) void checkCode(v);
              }}
              placeholder="000000"
              className="bg-card focus-visible:ring-ring/50 h-16 w-full rounded-2xl border px-4 text-center text-3xl font-bold tracking-[0.4em] outline-none focus-visible:ring-[3px]"
            />
            <button
              type="submit"
              disabled={busy || code.length !== 6}
              className={`${bigButton} bg-primary text-primary-foreground mt-3`}
            >
              {busy ? t("Checking…") : t("Continue")}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void sendCode()}
              className="text-muted-foreground mt-1 inline-flex h-11 w-full items-center justify-center text-sm font-medium"
            >
              {t("Send a new code")}
            </button>
          </form>
        )}

        {step === "pick" && children}
        <p className="text-muted-foreground pt-1 text-center text-xs">
          {t("Free. No password to remember. We never post anything.")}{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            {t("Privacy")}
          </Link>
        </p>
      </div>
    </main>
  );
}

type GoogleId = {
  accounts: {
    id: {
      initialize: (o: {
        client_id: string;
        callback: (r: { credential: string }) => void;
      }) => void;
      renderButton: (el: HTMLElement, o: Record<string, unknown>) => void;
    };
  };
};

/** Google's own button on the website (its sign-in can't run in our app's web view). */
function GoogleWebButton({
  clientId,
  onToken,
}: {
  clientId: string;
  onToken: (idToken: string) => void;
}) {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const cb = useRef(onToken);
  useEffect(() => {
    cb.current = onToken;
  });
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const render = () => {
      const g = (window as unknown as { google?: GoogleId }).google;
      if (!g || !box.current) return;
      g.accounts.id.initialize({
        client_id: clientId,
        callback: (r) => cb.current(r.credential),
      });
      box.current.replaceChildren();
      g.accounts.id.renderButton(box.current, {
        // Google's dark button in dark mode, so it doesn't glare white.
        theme: isDark(media) ? "filled_black" : "outline",
        size: "large",
        shape: "pill",
        text: t("continue_with"),
        width: Math.min(box.current.clientWidth || 360, 400),
      });
    };
    media.addEventListener("change", render);
    const id = "google-gsi";
    if (document.getElementById(id)) render();
    else {
      const s = document.createElement("script");
      s.id = id;
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = render;
      document.head.appendChild(s);
    }
    return () => media.removeEventListener("change", render);
  }, [clientId, t]);
  return <div ref={box} className="flex min-h-11 w-full justify-center" />;
}

/** Dark mode as the learner sees it: their setting, else the device's. */
function isDark(media: MediaQueryList): boolean {
  const theme = document.documentElement.dataset.theme;
  return theme === "dark" || (theme !== "light" && media.matches);
}

function AppleLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.83-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.33-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.68-.92 2.68.97.07 1.96-.5 2.57-1.23z" />
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.9a5.05 5.05 0 0 1-2.2 3.3v2.75h3.55c2.08-1.92 3.25-4.74 3.25-8.08z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.55-2.75c-.99.66-2.25 1.06-3.73 1.06-2.87 0-5.3-1.94-6.16-4.54H2.17v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.17A11 11 0 0 0 1 12c0 1.78.43 3.46 1.17 4.94l3.67-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.17 7.06l3.67 2.84C6.7 7.3 9.13 5.38 12 5.38z"
      />
    </svg>
  );
}
