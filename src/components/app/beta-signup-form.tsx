"use client";

import { MailCheck } from "lucide-react";
import { useState } from "react";
import { useT } from "@/components/app/i18n";

/**
 * "Want to be a beta tester?": the person leaves their email and we email
 * them their personal invite link (never shown here).
 */
export function BetaSignupForm() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "bad-email" | "error"
  >("idle");

  if (status === "sent")
    return (
      <div role="status" className="bg-primary-soft mt-8 rounded-2xl p-5">
        <MailCheck className="text-primary-ink size-7" aria-hidden="true" />
        <p className="font-display mt-2 text-xl font-bold">
          {t("Check your email")}
        </p>
        <p className="mt-1 leading-relaxed">
          {t("We sent your beta link to")} <strong>{email}</strong>.{" "}
          {t(
            "Open it on your phone, or copy it and paste it below. It can take a minute; check your spam folder too.",
          )}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-primary-ink focus-visible:ring-ring/50 mt-2 -ml-2 inline-flex h-11 items-center rounded-full px-2 text-sm font-semibold underline outline-none focus-visible:ring-[3px]"
        >
          {t("Use a different email")}
        </button>
      </div>
    );

  return (
    <form
      className="mt-8"
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("sending");
        const res = await fetch("/api/beta", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email }),
        }).catch(() => null);
        setStatus(
          res?.ok ? "sent" : res?.status === 400 ? "bad-email" : "error",
        );
      }}
    >
      <label htmlFor="beta-email" className="font-semibold">
        {t("Your email")}
      </label>
      <input
        id="beta-email"
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (status !== "sending") setStatus("idle");
        }}
        placeholder={t("you@example.com")}
        aria-invalid={status === "bad-email"}
        aria-describedby={
          status === "bad-email" || status === "error"
            ? "beta-error"
            : undefined
        }
        className="bg-card focus-visible:ring-ring/50 mt-2 h-12 w-full rounded-2xl border px-4 text-base outline-none focus-visible:ring-[3px]"
      />
      {(status === "bad-email" || status === "error") && (
        <p id="beta-error" className="text-mistake-ink mt-2 text-sm">
          {status === "bad-email"
            ? t("That email doesn't look right. Check it and try again.")
            : t(
                "Couldn't send it. Check your connection and try again in a minute.",
              )}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-3 inline-flex h-13 w-full items-center justify-center rounded-full px-6 font-semibold outline-none focus-visible:ring-[3px] disabled:opacity-60"
      >
        {status === "sending" ? t("Sending...") : t("Send me my beta link")}
      </button>
      <p className="text-muted-foreground mt-2 text-sm">
        {t("Free. We only use your email for your link and Lanzo news.")}
      </p>
    </form>
  );
}
