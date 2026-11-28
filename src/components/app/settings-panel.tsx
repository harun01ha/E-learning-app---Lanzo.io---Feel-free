"use client";

import {
  ArrowRight,
  Bell,
  ChevronsUpDown,
  BookOpen,
  FileText,
  Gem,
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
import { type ReactNode, useId, useState, useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

import { GOAL_OPTIONS } from "@/lib/learn/profile";
import { poseSrc } from "@/lib/mascot/mascot";
import { isLocale, LOCALE_NAMES, LOCALES } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

import { setSoundOn, soundOn } from "./feedback";
import { setWeeklyGoal, useJourney } from "./journey";
import { resetAllProgress } from "./progress";
import { saveAndClearThisPhone } from "./progress-sync";
import { type Settings, updateSettings, useSettings } from "./settings";
import { TourButton } from "./walkthrough";
import {
  saveLocale,
  savedLocale,
  useLocale,
  useT,
} from "@/components/app/i18n";

/**
 * Settings laid out like the app will have them at launch: grouped lists,
 * one coloured icon per row. Rows for things that come with the phone app
 * (reminders) are already here, marked "Soon".
 */

const rowBase =
  "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left outline-none";

function Group({
  title,
  footer,
  children,
}: {
  title: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="mt-7">
      <h2
        id={id}
        className="text-muted-foreground px-4 text-xs font-bold tracking-wide uppercase"
      >
        {title}
      </h2>
      <div className="bg-card mt-2 divide-y overflow-hidden rounded-2xl border">
        {children}
      </div>
      {footer && (
        <p className="text-muted-foreground mt-2 px-4 text-sm leading-snug">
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
  label: ReactNode;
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

/**
 * The app's language. "Phone language" follows the phone (English when the
 * phone's language isn't one Lanzo speaks); picking one keeps it on this
 * phone. The page reloads so every screen and lesson switches at once.
 */
function LanguageRow() {
  const t = useT();
  const locale = useLocale();
  const id = useId();
  // Read after the first paint: the server can't see this choice.
  const saved = useSyncExternalStore(noSubscribe, savedLocale, () => null);
  return (
    <label
      htmlFor={id}
      className={cn(
        rowBase,
        "has-focus-visible:ring-ring/50 relative has-focus-visible:ring-[3px] has-focus-visible:ring-inset",
      )}
    >
      <RowIcon Icon={Globe} tone="bg-blue-500" />
      <span className="min-w-0 flex-1 font-medium">{t("Language")}</span>
      <span className="text-muted-foreground text-sm">
        {LOCALE_NAMES[locale]}
      </span>
      <ChevronsUpDown
        className="text-muted-foreground size-4 shrink-0"
        aria-hidden="true"
      />
      <select
        id={id}
        value={saved ?? "auto"}
        onChange={(e) => {
          const v = e.target.value;
          saveLocale(isLocale(v) ? v : null);
          window.location.reload();
        }}
        // Invisible on top of the row: the phone's own picker opens.
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        <option value="auto">{t("Phone language")}</option>
        {LOCALES.map((l) => (
          <option key={l} value={l}>
            {LOCALE_NAMES[l]}
          </option>
        ))}
      </select>
    </label>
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
  const t = useT();
  return (
    <div className={rowBase}>
      <RowIcon Icon={Icon} tone={tone} />
      <span className="min-w-0 flex-1 font-medium">{label}</span>
      <span className="text-muted-foreground text-sm">{value}</span>
      {soon && (
        <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-xs font-semibold">
          {t("Soon")}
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
    <fieldset className="px-4 py-3">
      <legend className="sr-only">{label}</legend>
      <div className="flex items-center gap-3" aria-hidden="true">
        <RowIcon Icon={Icon} tone={tone} />
        <span className="font-medium">{label}</span>
      </div>
      <div className="bg-muted mt-2 flex gap-1 rounded-full p-1">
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
                "focus-visible:ring-ring/50 h-11 flex-1 rounded-full px-2 text-sm font-semibold outline-none focus-visible:ring-[3px]",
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

/** Every setting, grouped like the launch app. */
export function SettingsPanel({
  canSignOut,
  install,
  plan = null,
  manageUrl = null,
}: {
  canSignOut: boolean;
  /** Where the member manages their subscription (Apple's page, or our
   * link to Paddle's page for website payments), if billed. */
  manageUrl?: string | null;
  /** The plan's name when premium locks are on (links to the offer). */
  plan?: ReactNode;
  /** The "Add to home screen" card, shown just before Account. */
  install?: ReactNode;
}) {
  const t = useT();
  const s = useSettings();
  const journey = useJourney();
  const [sound, setSound] = useState<boolean | null>(null);
  const soundIsOn = sound ?? (s ? soundOn() : false);

  return (
    <>
      <Group
        title={t("Learning")}
        footer={t(
          "Your weekly goal sets the ring on Home. Busy week? Lower it any time.",
        )}
      >
        <Segmented
          Icon={Target}
          tone="bg-rose-500"
          label={t("Lessons per week")}
          value={journey?.weeklyGoal}
          options={GOAL_OPTIONS.map((g) => ({ value: g, label: String(g) }))}
          onChange={(g) => setWeeklyGoal(g)}
        />
        <LinkRow
          href="/learn/quiz"
          Icon={Sparkles}
          tone="bg-violet-500"
          label={t("Retake the business quiz")}
        />
        <TourButton className="min-h-14 rounded-none border-0 px-4 [&>img]:size-8" />
      </Group>

      <Group
        title={t("Notifications")}
        footer={t(
          "Reminders arrive with the phone app. For now Lanzo nudges you on Home.",
        )}
      >
        <Switch
          Icon={Bell}
          tone="bg-red-500"
          label={t("Weekly reminder")}
          hint={t("A gentle nudge on your planned days.")}
          on={false}
          onChange={() => undefined}
          disabled
        />
      </Group>

      <Group title={t("Appearance")}>
        <Segmented
          Icon={Palette}
          tone="bg-indigo-500"
          label={t("Colours")}
          value={s?.theme}
          options={[
            { value: "system", label: t("Auto") },
            { value: "light", label: t("Light") },
            { value: "dark", label: t("Dark") },
          ]}
          onChange={set("theme")}
        />
        <Segmented
          Icon={Type}
          tone="bg-sky-500"
          label={t("Text size")}
          value={s?.text}
          options={[
            { value: "normal", label: t("Standard") },
            { value: "large", label: t("Large") },
            { value: "xl", label: t("Larger") },
          ]}
          onChange={set("text")}
        />
        <Switch
          Icon={BookOpen}
          tone="bg-amber-500"
          label={t("Easy-read font")}
          hint={t(
            "More space between letters. Many dyslexic readers find it helps.",
          )}
          on={s?.font === "easy"}
          onChange={(on) => updateSettings({ font: on ? "easy" : "default" })}
        />
        <Switch
          Icon={Move}
          tone="bg-slate-500"
          label={t("Reduce motion")}
          hint={t("Turns off animations and confetti.")}
          on={s?.motion === "reduce"}
          onChange={(on) =>
            updateSettings({ motion: on ? "reduce" : "system" })
          }
        />
      </Group>

      <Group title={t("Sound and Lanzo")}>
        <Switch
          Icon={Volume2}
          tone="bg-orange-500"
          label={t("Sounds")}
          hint={t("On an iPhone they follow the silent switch.")}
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
            <span className="block font-medium">
              {t("Show Lanzo the shark")}
            </span>
            <span className="text-muted-foreground block text-sm leading-snug">
              {t("Cheers your wins and helps when you're stuck.")}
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

      <Group title={t("Language and plan")}>
        <LanguageRow />
        {plan ? (
          <LinkRow
            href="/learn/premium"
            Icon={Gem}
            tone="bg-emerald-500"
            label={
              <>
                {t("Your plan:")} {plan}
              </>
            }
          />
        ) : (
          <InfoRow
            Icon={Gem}
            tone="bg-emerald-500"
            label={t("Your plan")}
            value={t("Free beta")}
          />
        )}
        {manageUrl && (
          <a
            href={manageUrl}
            className={cn(
              rowBase,
              "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:ring-inset",
            )}
          >
            <RowIcon Icon={Gem} tone="bg-gray-500" />
            <span className="min-w-0 flex-1 font-medium">
              {manageUrl.startsWith("/")
                ? t("Manage or cancel (billed by Paddle)")
                : t("Manage or cancel (billed by Apple)")}
            </span>
            <ArrowRight
              className="text-muted-foreground size-4 shrink-0"
              aria-hidden="true"
            />
          </a>
        )}
      </Group>

      <Group title={t("Help and legal")}>
        <LinkRow
          href="/review"
          Icon={Megaphone}
          tone="bg-amber-500"
          label={t("Requests and reviews")}
        />
        <LinkRow
          href="/privacy"
          Icon={Lock}
          tone="bg-gray-500"
          label={t("Privacy: what we save")}
        />
        <LinkRow
          href="/terms"
          Icon={FileText}
          tone="bg-gray-500"
          label={t("Terms and refunds")}
        />
        <LinkRow
          href="/learn/affiliate-links"
          Icon={Handshake}
          tone="bg-cyan-600"
          label={t("How affiliate links work")}
        />
      </Group>

      {install}

      <AccountGroup canSignOut={canSignOut} />

      <p className="text-muted-foreground mt-8 text-center text-xs">
        {t("Lanzo")}
      </p>
    </>
  );
}

/**
 * Sign out on this phone. Progress is saved to the account first; notes only
 * live on the phone, so the confirm step says they will be removed.
 */
function SignOut() {
  const t = useT();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <div>
      {confirm ? (
        <div className="bg-mistake-soft space-y-3 p-4">
          <p className="text-mistake-ink text-sm font-semibold">
            {t(
              'Sign out on this phone? Your lessons, ticks and to-dos stay saved in your account. Your notes are only on this phone and will be removed. To get back in, use the Apple, Google or email you saved your account with, or your sign-in link ("Use Lanzo on another phone").',
            )}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirm(false)}
              className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              {t("Stay signed in")}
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
              {busy ? t("Signing out…") : t("Sign out")}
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
            {t("Sign out on this phone")}
          </span>
        </button>
      )}
    </div>
  );
}

/** Start over and sign out, with a confirm step before anything is lost. */
function AccountGroup({ canSignOut }: { canSignOut: boolean }) {
  const t = useT();
  const router = useRouter();
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <Group
      title={t("Account")}
      footer={t(
        "Lessons, ticks and to-dos are saved to your account. Notes stay on this phone only.",
      )}
    >
      {confirmReset ? (
        <div className="bg-mistake-soft space-y-3 p-4">
          <p className="text-mistake-ink text-sm font-semibold">
            {t(
              "Start over from zero? This clears finished lessons, ticks, to-dos, notes and your quiz, on this phone and in your account, and shows the welcome again. It can't be undone.",
            )}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              {t("Keep it")}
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
              {t("Start over")}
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
            {t("Start over from zero")}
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
  const t = useT();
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
        <span className="block font-medium">
          {t("Use Lanzo on another phone")}
        </span>
        <span
          className="text-muted-foreground block text-sm"
          aria-live="polite"
        >
          {state === "copied"
            ? t("Sign-in link copied. Keep it private: it opens your account.")
            : state === "failed"
              ? t("Couldn't copy. Check your connection and try again.")
              : t("Copies your private sign-in link")}
        </span>
      </span>
    </button>
  );
}

/** Deletes the account for good, after a clear confirm step. */
function DeleteAccount() {
  const t = useT();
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
        <span className="min-w-0 flex-1 font-medium">
          {t("Delete my account")}
        </span>
      </button>
    );
  return (
    <div className="bg-mistake-soft space-y-3 p-4">
      <p className="text-mistake-ink text-sm font-semibold">
        {t(
          "Delete your account for good? Your progress, to-dos and toolkit are erased and can't come back. If you pay through Apple, also cancel in your iPhone's Settings > Apple ID > Subscriptions: deleting here doesn't stop Apple's billing.",
        )}
      </p>
      {failed && (
        <p role="alert" className="text-mistake-ink text-sm">
          {t("That didn't work. Check your connection and try again.")}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setConfirm(false)}
          className="focus-visible:ring-ring/50 bg-card h-11 flex-1 rounded-full border text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {t("Keep my account")}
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
          {busy ? t("Deleting…") : t("Delete for good")}
        </button>
      </div>
    </div>
  );
}
