"use client";

import {
  ArrowRight,
  Bell,
  BookOpen,
  FileText,
  Globe,
  Handshake,
  Lock,
  LogOut,
  Megaphone,
  Move,
  Palette,
  RotateCcw,
  Smartphone,
  Sparkles,
  Target,
  Trash2,
  Type,
  type LucideIcon,
  Volume2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useId, useState } from "react";

import { GOAL_OPTIONS } from "@/lib/learn/profile";
import { poseSrc } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { setSoundOn, soundOn } from "./feedback";
import { setWeeklyGoal, useJourney } from "./journey";
import { resetAllProgress } from "./progress";
import { saveAndClearThisPhone } from "./progress-sync";
import { type Settings, updateSettings, useSettings } from "./settings";
import { TourButton } from "./walkthrough";

/**
 * Settings. On a phone: grouped lists with one coloured icon per row, like
 * the phone app. On a computer: a section menu on the left and calm,
 * card-style sections on the right, like the settings page of any website.
 * Rows for things that come with the phone app (reminders) are already
 * here, marked "Soon".
 */

const rowBase =
  "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left outline-none lg:px-6";

/** The sections, in page order, for the menu on a computer. */
const SECTIONS = [
  { id: "profile", label: "Profile" },
  { id: "billing", label: "Billing" },
  { id: "learning", label: "Learning" },
  { id: "appearance", label: "Appearance" },
  { id: "sound", label: "Sound and Lanzo" },
  { id: "notifications", label: "Notifications" },
  { id: "help", label: "Help and legal" },
  { id: "account", label: "Account" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

/** The left-hand menu on a computer; marks the section in view. */
function SectionNav() {
  const [active, setActive] = useState<SectionId>("profile");
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        const first = SECTIONS.find((s) => seen.has(s.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-10% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Settings sections" className="hidden lg:block">
      <ul className="sticky top-10 space-y-0.5">
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={() => setActive(s.id)}
              aria-current={active === s.id ? "true" : undefined}
              className={cn(
                "focus-visible:ring-ring/50 block rounded-lg px-3 py-2 text-sm font-medium outline-none focus-visible:ring-[3px]",
                active === s.id
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Group({
  id: anchor,
  title,
  description,
  footer,
  children,
}: {
  id?: SectionId;
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section
      id={anchor}
      aria-labelledby={id}
      className="mt-7 scroll-mt-6 lg:mt-12 lg:scroll-mt-10"
    >
      <h2
        id={id}
        className="text-muted-foreground lg:text-foreground px-4 text-xs font-bold tracking-wide uppercase lg:px-0 lg:text-lg lg:tracking-normal lg:normal-case"
      >
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-0.5 hidden text-sm lg:block">
          {description}
        </p>
      )}
      <div className="bg-card mt-2 divide-y overflow-hidden rounded-2xl border lg:mt-4 lg:rounded-xl lg:shadow-xs">
        {children}
      </div>
      {footer && (
        <p className="text-muted-foreground mt-2 px-4 text-sm leading-snug lg:px-0">
          {footer}
        </p>
      )}
    </section>
  );
}

function RowIcon({ Icon, tone }: { Icon: LucideIcon; tone: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-lg text-white",
        tone,
        "lg:bg-muted lg:text-muted-foreground",
      )}
    >
      <Icon className="size-[1.1rem]" />
    </span>
  );
}

function LinkRow({
  href,
  Icon,
  tone,
  label,
}: {
  href: string;
  Icon: LucideIcon;
  tone: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        rowBase,
        "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
      )}
    >
      <RowIcon Icon={Icon} tone={tone} />
      <span className="min-w-0 flex-1 font-medium">{label}</span>
      <ArrowRight
        className="text-muted-foreground size-4 shrink-0"
        aria-hidden="true"
      />
    </Link>
  );
}

function InfoRow({
  Icon,
  tone,
  label,
  value,
  soon = false,
}: {
  Icon: LucideIcon;
  tone: string;
  label: string;
  value: string;
  soon?: boolean;
}) {
  return (
    <div className={rowBase}>
      <RowIcon Icon={Icon} tone={tone} />
      <span className="min-w-0 flex-1 font-medium">{label}</span>
      <span className="text-muted-foreground text-sm">{value}</span>
      {soon && (
        <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-xs font-semibold">
          Soon
        </span>
      )}
    </div>
  );
}

function Switch({
  Icon,
  tone,
  label,
  hint,
  on,
  onChange,
  disabled = false,
}: {
  Icon: LucideIcon;
  tone: string;
  label: string;
  hint?: string;
  on: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={() => onChange(!on)}
      className={cn(
        rowBase,
        "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset disabled:opacity-60",
      )}
    >
      <RowIcon Icon={Icon} tone={tone} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{label}</span>
        {hint && (
          <span className="text-muted-foreground block text-sm leading-snug">
            {hint}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-200",
          on ? "bg-success" : "bg-muted border",
        )}
      >
        <span
          className={cn(
            "size-6 rounded-full shadow-sm transition-transform duration-200",
            on ? "translate-x-6 bg-white" : "bg-muted-foreground",
          )}
        />
      </span>
    </button>
  );
}

function Segmented<T extends string | number>({
  Icon,
  tone,
  label,
  value,
  options,
  onChange,
}: {
  Icon: LucideIcon;
  tone: string;
  label: string;
  value: T | undefined;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="px-4 py-3 lg:flex lg:items-center lg:gap-6 lg:px-6">
      <legend className="sr-only">{label}</legend>
      <div className="flex items-center gap-3 lg:flex-1" aria-hidden="true">
        <RowIcon Icon={Icon} tone={tone} />
        <span className="font-medium">{label}</span>
      </div>
      <div className="bg-muted mt-2 flex gap-1 rounded-full p-1 lg:mt-0 lg:w-80 lg:shrink-0">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              aria-pressed={on}
              aria-label={`${label}: ${o.label}`}
              onClick={() => onChange(o.value)}
              className={cn(
                "focus-visible:ring-ring/50 h-11 flex-1 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px] lg:h-9",
                on
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const set =
  <K extends keyof Settings>(key: K) =>
  (value: Settings[K]) =>
    updateSettings({ [key]: value } as Partial<Settings>);

/** Every setting, in sections, with the billing section near the top. */
export function SettingsPanel({
  canSignOut,
  profile,
  billing,
}: {
  canSignOut: boolean;
  /** Name, avatar and plan badge at the top. */
  profile: ReactNode;
  /** The Billing section's content (plan, change plan, cancel). */
  billing: ReactNode;
}) {
  const s = useSettings();
  const journey = useJourney();
  const [sound, setSound] = useState<boolean | null>(null);
  const soundIsOn = sound ?? (s ? soundOn() : false);

  return (
    <div className="lg:mt-8 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12 xl:gap-16">
      <SectionNav />
      <div className="min-w-0 lg:max-w-3xl">
        <section id="profile" aria-label="Profile" className="scroll-mt-10">
          {profile}
        </section>

        <Group
          id="billing"
          title="Billing"
          description="Your plan, payment method and receipts."
        >
          {billing}
        </Group>

        <Group
          id="learning"
          title="Learning"
          description="How much you plan to learn and where you start."
          footer="Your weekly goal sets the ring on Home. Busy week? Lower it any time."
        >
          <Segmented
            Icon={Target}
            tone="bg-rose-500"
            label="Lessons per week"
            value={journey?.weeklyGoal}
            options={GOAL_OPTIONS.map((g) => ({ value: g, label: String(g) }))}
            onChange={(g) => setWeeklyGoal(g)}
          />
          <LinkRow
            href="/learn/quiz"
            Icon={Sparkles}
            tone="bg-violet-500"
            label="Retake the business quiz"
          />
          <TourButton className="min-h-14 rounded-none border-0 px-4 lg:px-6 [&>img]:size-8" />
        </Group>

        <Group
          id="appearance"
          title="Appearance"
          description="Colours, text and language."
        >
          <Segmented
            Icon={Palette}
            tone="bg-indigo-500"
            label="Colours"
            value={s?.theme}
            options={[
              { value: "system", label: "Auto" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ]}
            onChange={set("theme")}
          />
          <Segmented
            Icon={Type}
            tone="bg-sky-500"
            label="Text size"
            value={s?.text}
            options={[
              { value: "normal", label: "Standard" },
              { value: "large", label: "Large" },
              { value: "xl", label: "Larger" },
            ]}
            onChange={set("text")}
          />
          <Switch
            Icon={BookOpen}
            tone="bg-amber-500"
            label="Easy-read font"
            hint="More space between letters. Many dyslexic readers find it helps."
            on={s?.font === "easy"}
            onChange={(on) => updateSettings({ font: on ? "easy" : "default" })}
          />
          <Switch
            Icon={Move}
            tone="bg-slate-500"
            label="Reduce motion"
            hint="Turns off animations and confetti."
            on={s?.motion === "reduce"}
            onChange={(on) =>
              updateSettings({ motion: on ? "reduce" : "system" })
            }
          />
          <InfoRow
            Icon={Globe}
            tone="bg-blue-500"
            label="Language"
            value="English"
          />
        </Group>

        <Group
          id="sound"
          title="Sound and Lanzo"
          description="Sounds and the shark who cheers you on."
        >
          <Switch
            Icon={Volume2}
            tone="bg-orange-500"
            label="Sounds"
            hint="On an iPhone they follow the silent switch."
            on={soundIsOn}
            onChange={(on) => {
              setSoundOn(on);
              setSound(on);
            }}
          />
          <button
            type="button"
            role="switch"
            aria-checked={s?.mascot ?? true}
            onClick={() => updateSettings({ mascot: !(s?.mascot ?? true) })}
            className={cn(
              rowBase,
              "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
            )}
          >
            <Image
              src={poseSrc("hello")}
              alt=""
              width={32}
              height={32}
              unoptimized
              className="size-8 shrink-0"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">Show Lanzo the shark</span>
              <span className="text-muted-foreground block text-sm leading-snug">
                Cheers your wins and helps when you&apos;re stuck.
              </span>
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-200",
                (s?.mascot ?? true) ? "bg-success" : "bg-muted border",
              )}
            >
              <span
                className={cn(
                  "size-6 rounded-full shadow-sm transition-transform duration-200",
                  (s?.mascot ?? true)
                    ? "translate-x-6 bg-white"
                    : "bg-muted-foreground",
                )}
              />
            </span>
          </button>
        </Group>

        <Group
          id="notifications"
          title="Notifications"
          footer="Reminders arrive with the phone app. For now Lanzo nudges you on Home."
        >
          <Switch
            Icon={Bell}
            tone="bg-red-500"
            label="Weekly reminder"
            hint="A gentle nudge on your planned days."
            on={false}
            onChange={() => undefined}
            disabled
          />
        </Group>

        <Group id="help" title="Help and legal">
          <LinkRow
            href="/review"
            Icon={Megaphone}
            tone="bg-amber-500"
            label="Requests and reviews"
          />
          <LinkRow
            href="/privacy"
            Icon={Lock}
            tone="bg-gray-500"
            label="Privacy: what we save"
          />
          <LinkRow
            href="/terms"
            Icon={FileText}
            tone="bg-gray-500"
            label="Terms and refunds"
          />
          <LinkRow
            href="/learn/affiliate-links"
            Icon={Handshake}
            tone="bg-cyan-600"
            label="How affiliate links work"
          />
        </Group>

        <AccountGroup canSignOut={canSignOut} />

        <p className="text-muted-foreground mt-8 text-center text-xs lg:text-left">
          Lanzo
        </p>
      </div>
    </div>
  );
}

/**
 * Sign out on this phone. Progress is saved to the account first; notes only
 * live on the phone, so the confirm step says they will be removed.
 */
function SignOut() {
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <div>
      {confirm ? (
        <div className="bg-mistake-soft space-y-3 p-4">
          <p className="text-mistake-ink text-sm font-semibold">
            Sign out on this phone? Your lessons, ticks and to-dos stay saved in
            your account. Your notes are only on this phone and will be removed.
            To get back in, use the Apple, Google or email you saved your
            account with, or your sign-in link (&quot;Use Lanzo on another
            phone&quot;).
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirm(false)}
              className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              Stay signed in
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                await saveAndClearThisPhone();
                await fetch("/api/sign-out", { method: "POST" }).catch(
                  () => null,
                );
                // A full load at the log-in screen, inside the app.
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination
                window.location.assign("/learn?signin");
              }}
              className="focus-visible:ring-ring/50 bg-destructive h-11 flex-1 rounded-full text-sm font-semibold text-white outline-none focus-visible:ring-[3px] disabled:opacity-60"
            >
              {busy ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirm(true)}
          className={cn(
            rowBase,
            "text-destructive focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
          )}
        >
          <RowIcon Icon={LogOut} tone="bg-red-600" />
          <span className="min-w-0 flex-1 font-medium">
            Sign out on this phone
          </span>
        </button>
      )}
    </div>
  );
}

/** Start over and sign out, with a confirm step before anything is lost. */
function AccountGroup({ canSignOut }: { canSignOut: boolean }) {
  const router = useRouter();
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <Group
      id="account"
      title="Account"
      description="Your progress, other devices and your data."
      footer="Lessons, ticks and to-dos are saved to your account. Notes stay on this phone only."
    >
      {confirmReset ? (
        <div className="bg-mistake-soft space-y-3 p-4">
          <p className="text-mistake-ink text-sm font-semibold">
            Start over from zero? This clears finished lessons, ticks, to-dos,
            notes and your quiz, on this phone and in your account, and shows
            the welcome again. It can&apos;t be undone.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              Keep it
            </button>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
                // Back to Home, which now shows the first-visit welcome.
                router.push("/learn");
              }}
              className="focus-visible:ring-ring/50 bg-destructive h-11 flex-1 rounded-full text-sm font-semibold text-white outline-none focus-visible:ring-[3px]"
            >
              Start over
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className={cn(
            rowBase,
            "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
          )}
        >
          <RowIcon Icon={RotateCcw} tone="bg-amber-600" />
          <span className="min-w-0 flex-1 font-medium">
            Start over from zero
          </span>
        </button>
      )}
      {canSignOut && <CopySignInLink />}
      {canSignOut && <SignOut />}
      {canSignOut && <DeleteAccount />}
    </Group>
  );
}

/** Copies the member's own sign-in link, to open Lanzo on another phone. */
function CopySignInLink() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          const r = await fetch("/api/account/link", { cache: "no-store" });
          const { link } = (await r.json()) as { link: string };
          await navigator.clipboard.writeText(link);
          setState("copied");
        } catch {
          setState("failed");
        }
      }}
      className={cn(
        rowBase,
        "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
      )}
    >
      <RowIcon Icon={Smartphone} tone="bg-indigo-600" />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">Use Lanzo on another phone</span>
        <span
          className="text-muted-foreground block text-sm"
          aria-live="polite"
        >
          {state === "copied"
            ? "Sign-in link copied. Keep it private: it opens your account."
            : state === "failed"
              ? "Couldn't copy. Check your connection and try again."
              : "Copies your private sign-in link"}
        </span>
      </span>
    </button>
  );
}

/** Deletes the account for good, after a clear confirm step. */
function DeleteAccount() {
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!confirm)
    return (
      <button
        type="button"
        onClick={() => setConfirm(true)}
        className={cn(
          rowBase,
          "text-destructive focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
        )}
      >
        <RowIcon Icon={Trash2} tone="bg-red-600" />
        <span className="min-w-0 flex-1 font-medium">Delete my account</span>
      </button>
    );
  return (
    <div className="bg-mistake-soft space-y-3 p-4">
      <p className="text-mistake-ink text-sm font-semibold">
        Delete your account for good? Your progress, to-dos and toolkit are
        erased and can&apos;t come back. If you pay through Apple, also cancel
        in your iPhone&apos;s Settings &gt; Apple ID &gt; Subscriptions:
        deleting here doesn&apos;t stop Apple&apos;s billing.
      </p>
      {failed && (
        <p role="alert" className="text-mistake-ink text-sm">
          That didn&apos;t work. Check your connection and try again.
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setConfirm(false)}
          className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          Keep my account
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setFailed(false);
            const r = await fetch("/api/account/delete", {
              method: "POST",
            }).catch(() => null);
            if (!r?.ok) {
              setBusy(false);
              setFailed(true);
              return;
            }
            await saveAndClearThisPhone().catch(() => {});
            // A full load: every screen must see the new sign-in state.
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            window.location.assign("/learn");
          }}
          className="focus-visible:ring-ring/50 bg-destructive h-11 flex-1 rounded-full text-sm font-semibold text-white outline-none focus-visible:ring-[3px] disabled:opacity-60"
        >
          {busy ? "Deleting…" : "Delete for good"}
        </button>
      </div>
    </div>
  );
}
