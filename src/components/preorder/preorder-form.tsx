"use client";

import { Check, Crown, Loader2, Mail, Share2 } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import { FOUNDING_PRICE, FOUNDING_SPOTS, REGULAR_YEARLY } from "./offer";

type Kind = "list" | "founding";
type Done =
  { kind: "list" } | { kind: "founding"; spot: number } | { kind: "full" };

/** Where the visit came from: ?ref=tiktok or ?utm_source=tiktok. */
function sourceFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("ref") ?? params.get("utm_source") ?? "";
    return /^[\w.-]{1,40}$/.test(raw) ? raw.toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}

export function PreorderForm() {
  const [kind, setKind] = useState<Kind>("founding");
  const [email, setEmail] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const emailId = useId();
  const errorId = useId();

  // The real number of founding spots left. Shown only once we know it.
  useEffect(() => {
    let alive = true;
    fetch("/api/preorder")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { spotsLeft: number | null } | null) => {
        if (!alive || typeof d?.spotsLeft !== "number") return;
        setLeft(d.spotsLeft);
        if (d.spotsLeft === 0) setKind("list");
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const foundingGone = left === 0;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    const website = new FormData(event.currentTarget).get("website");
    try {
      const res = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          kind,
          source: sourceFromUrl(),
          website: typeof website === "string" ? website : "",
        }),
      });
      if (res.status === 400) {
        setError("That email doesn't look right. Check it and try again.");
        return;
      }
      if (!res.ok) {
        setError(
          res.status === 429
            ? "Too many tries from this connection. Wait a few minutes."
            : "Something went wrong on our side. Please try again.",
        );
        return;
      }
      const data = (await res.json()) as Done & { spotsLeft: number | null };
      if (typeof data.spotsLeft === "number") setLeft(data.spotsLeft);
      setDone(data);
      track("preorder_joined", { kind: data.kind });
    } catch {
      setError("No connection. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <Success done={done} />;

  return (
    <form
      onSubmit={submit}
      noValidate
      className="bg-card rounded-[28px] border p-2 shadow-[0_1px_0_0_var(--border),0_24px_48px_-24px_oklch(0.3_0.1_268/0.25)]"
    >
      <fieldset>
        <legend className="sr-only">Choose how to join</legend>
        <div className="grid gap-2">
          <Option
            name="kind"
            value="founding"
            checked={kind === "founding"}
            disabled={foundingGone}
            onChange={() => setKind("founding")}
            icon={<Crown className="size-5" aria-hidden="true" />}
            title="Founding member"
            badge={
              foundingGone
                ? "All taken"
                : left === null
                  ? `First ${FOUNDING_SPOTS} only`
                  : `${left} of ${FOUNDING_SPOTS} left`
            }
            featured
          >
            <span className="text-foreground font-semibold">
              {FOUNDING_PRICE}/year
            </span>{" "}
            <span className="line-through decoration-1">{REGULAR_YEARLY}</span>,
            locked in for as long as you stay a member. Nothing to pay today.
          </Option>
          <Option
            name="kind"
            value="list"
            checked={kind === "list"}
            onChange={() => setKind("list")}
            icon={<Mail className="size-5" aria-hidden="true" />}
            title="Early access list"
            badge="Free"
          >
            Get an email the day Lanzo opens. No commitment.
          </Option>
        </div>
      </fieldset>

      <div className="p-2 pt-4">
        <label htmlFor={emailId} className="sr-only">
          Your email
        </label>
        <input
          id={emailId}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="bg-background focus-visible:ring-ring/50 focus-visible:border-primary h-13 w-full rounded-2xl border px-4 text-base outline-none focus-visible:ring-[3px]"
        />
        {/* Hidden from people; only bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-destructive mt-2 text-sm font-medium"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 mt-3 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors outline-none focus-visible:ring-[3px] disabled:opacity-70"
        >
          {busy && <Loader2 className="size-5 animate-spin" aria-hidden />}
          {kind === "founding" ? "Reserve my founding spot" : "Join the list"}
        </button>
        <p className="text-muted-foreground mt-3 text-center text-xs leading-relaxed">
          {kind === "founding"
            ? "No card needed. On launch day you get a private link to start your year through the App Store. Skip it and nothing happens."
            : "One email when Lanzo opens, a few launch updates. Unsubscribe any time."}
        </p>
      </div>
    </form>
  );
}

function Option({
  name,
  value,
  checked,
  disabled,
  onChange,
  icon,
  title,
  badge,
  featured,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  icon: React.ReactNode;
  title: string;
  badge: string;
  featured?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "relative flex cursor-pointer gap-3 rounded-[22px] border-2 p-4 transition-colors duration-150",
        checked
          ? "border-primary bg-primary-soft/60"
          : "hover:bg-muted/60 border-transparent",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-2xl",
          featured
            ? "bg-reward-soft text-reward-ink"
            : "bg-muted text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-display text-lg leading-tight font-bold">
            {title}
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-semibold",
              featured
                ? "bg-reward-soft text-reward-ink"
                : "bg-success-soft text-success-ink",
            )}
          >
            {badge}
          </span>
        </span>
        <span className="text-muted-foreground mt-1 block text-[15px] leading-snug">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2",
          checked ? "border-primary bg-primary text-primary-foreground" : "",
          "peer-focus-visible:ring-ring/50 peer-focus-visible:ring-[3px]",
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </label>
  );
}

function Success({ done }: { done: Done }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin;
    const text =
      "Lanzo: pick the online business that fits you, then build it step by step. Coming to iPhone.";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Lanzo", text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // The person closed the share sheet.
    }
  }

  const title =
    done.kind === "founding"
      ? `Founding spot #${done.spot} is yours`
      : "You're on the list";
  const body =
    done.kind === "founding"
      ? `Nothing to pay today. On launch day we email you a private link to start Lanzo at ${FOUNDING_PRICE}/year, locked in for as long as you stay.`
      : done.kind === "full"
        ? "All founding spots were just taken, so we put you on the early access list. You'll hear from us the day Lanzo opens."
        : "We'll email you the day Lanzo opens on iPhone.";

  return (
    <div
      role="status"
      className="bg-card animate-screen-in flex flex-col items-center rounded-[28px] border px-6 py-8 text-center"
    >
      <span className="bg-success text-success-foreground animate-check-pop flex size-14 items-center justify-center rounded-full">
        <Check className="size-7" strokeWidth={3} aria-hidden="true" />
      </span>
      <h2 className="font-display mt-4 text-2xl leading-tight font-bold">
        {title}
      </h2>
      <p className="text-muted-foreground mt-2 max-w-sm leading-relaxed">
        {body}
      </p>
      <button
        type="button"
        onClick={share}
        className="bg-card hover:bg-muted focus-visible:ring-ring/50 mt-6 inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-semibold outline-none focus-visible:ring-[3px]"
      >
        <Share2 className="size-4" aria-hidden="true" />
        {copied ? "Link copied" : "Tell a friend who wants to start"}
      </button>
    </div>
  );
}
