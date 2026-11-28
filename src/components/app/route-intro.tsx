"use client";

import {
  ArrowLeft,
  ArrowRight,
  Info,
  Lock,
  Star,
  Trophy,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { RouteIntroData } from "@/lib/learn/route-math";
import { type Pose, poseSrc } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { writeText } from "./local-store";
import { accountLoaded } from "./progress-sync";
import { useSettings } from "./settings";
import { localDay } from "@/lib/learn/local-day";
import { useT } from "@/components/app/i18n";

const KEY = "obapp:intro:";

export type { RouteIntroData };

export function introSeen(slug: string) {
  try {
    return localStorage.getItem(KEY + slug) !== null;
  } catch {
    return true;
  }
}

export function markSeen(slug: string) {
  try {
    // Through the store, so the account's copy is updated too: once seen,
    // it never shows by itself again for this account, on any device.
    writeText(KEY + slug, localDay());
  } catch {
    // Storage blocked: it may show again, which is fine.
  }
}

/**
 * The route's "wall": the first time a learner opens a route, three short
 * screens say what the business is, the path through the route, and where
 * it ends. "About this route" on the roadmap shows it again.
 */
export function RouteIntro({
  data,
  onStart,
  auto = true,
  openCount = 0,
}: {
  data: RouteIntroData;
  /**
   * What "Start the route" does. Without it (on the roadmap) the wall just
   * closes on the map, so the learner picks the first lesson there.
   */
  onStart?: () => void;
  /** Open by itself the first time (the roadmap). Off on the quiz result. */
  auto?: boolean;
  /** Opens the intro each time this goes up (the quiz result's Start). */
  openCount?: number;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const touch = useRef<number | null>(null);
  const settings = useSettings();
  const showShark = !settings || settings.mascot !== false;

  useEffect(() => {
    if (!auto) return;
    let live = true;
    // Wait for the account's copy first: on a new phone, or right after
    // logging in, "seen" may only be in the account so far.
    void accountLoaded().then(() => {
      if (live && !introSeen(data.slug)) setOpen(true);
    });
    return () => {
      live = false;
    };
  }, [data.slug, auto]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- opened from the parent's button
    if (openCount > 0) setOpen(true);
  }, [openCount]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      setI(0);
      d.showModal();
    }
    if (!open && d.open) d.close();
    // A screen left open is kept hidden when the learner moves to another
    // page (so Back returns to it). A hidden modal still blocks every tap on
    // the new page, so it closes whenever its screen is hidden or removed.
    return () => {
      if (d.open) d.close();
    };
  }, [open]);

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [i, open]);

  const close = () => {
    markSeen(data.slug);
    setOpen(false);
  };

  const screens: { pose: Pose; title: string; tab: string }[] = [
    {
      pose: "thinking",
      title: t("What is {route}?", { route: data.name }),
      tab: t("What it is"),
    },
    { pose: "go", title: t("Your path"), tab: t("Your path") },
    { pose: "win", title: t("Where you'll end up"), tab: t("The result") },
  ];
  const last = i === screens.length - 1;
  const go = (to: number) => {
    if (to < 0 || to >= screens.length) return;
    feedback("select");
    setI(to);
  };
  const start = () => {
    feedback("complete");
    close();
    if (onStart) return onStart();
    // Land on the map with the next lesson in view, not inside a lesson.
    requestAnimationFrame(() =>
      document
        .querySelector('[data-phases] [aria-current="step"]')
        ?.scrollIntoView({ block: "center" }),
    );
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-primary-ink focus-visible:ring-ring/50 -ml-1 inline-flex h-11 items-center gap-1.5 rounded-full px-1 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        <Info className="size-4" aria-hidden="true" />
        {t("About this route")}
      </button>
      <dialog
        ref={dialog}
        onClose={close}
        aria-labelledby="route-intro-title"
        className="bg-background text-foreground m-0 h-dvh max-h-none w-full max-w-none p-0 backdrop:bg-transparent"
      >
        <div
          data-focus-card
          className="mx-auto flex h-full max-w-md flex-col px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:select-none"
          // Swipe with a finger, or drag with the mouse on a computer.
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            touch.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (touch.current === null) return;
            const dx = e.clientX - touch.current;
            touch.current = null;
            if (dx < -50) go(i + 1);
            if (dx > 50) go(i - 1);
          }}
          onPointerCancel={() => (touch.current = null)}
          // Arrow keys on a keyboard.
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(i + 1);
            if (e.key === "ArrowLeft") go(i - 1);
          }}
        >
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm tabular-nums lg:hidden">
              {t("{n} of {total}", { n: i + 1, total: screens.length })}
            </p>
            {/* On a computer: the three screens as tabs you can click. */}
            <div
              className="bg-muted hidden gap-1 rounded-full p-1 lg:flex"
              role="group"
              aria-label={t("Jump to")}
            >
              {screens.map((s, k) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => go(k)}
                  aria-current={k === i ? "step" : undefined}
                  className={cn(
                    "focus-visible:ring-ring/50 h-9 rounded-full px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]",
                    k === i
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {s.tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={close}
              className="focus-visible:ring-ring/50 text-muted-foreground -mr-2 inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]"
            >
              {t("Skip")}
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div
            key={i}
            className="animate-rise-in -mx-6 flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-4"
          >
            {showShark && (
              <Image
                src={poseSrc(screens[i].pose)}
                alt=""
                width={112}
                height={112}
                unoptimized
                draggable={false}
                className="animate-shark-pop mx-auto size-28 shrink-0 select-none"
              />
            )}
            <h2
              id="route-intro-title"
              ref={heading}
              tabIndex={-1}
              className="font-display mt-3 text-center text-2xl leading-tight font-bold outline-none"
            >
              {screens[i].title}
            </h2>

            {i === 0 && (
              <ul className="mt-5 space-y-3">
                {(data.intro.length
                  ? data.intro
                  : [{ title: data.name, text: data.summary }]
                ).map((p) => (
                  <li key={p.title} className="bg-card rounded-2xl border p-4">
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-muted-foreground mt-1 text-base leading-snug">
                      {p.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {i === 1 && <PathMap phases={data.phases} />}

            {i === 2 && (
              <>
                <p className="mt-4 text-center text-lg leading-relaxed">
                  {data.summary}
                </p>
                {data.facts.length > 0 && (
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {data.facts.map((f) => (
                      <li
                        key={f}
                        className="bg-muted rounded-full px-3 py-1 text-sm font-medium"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>

          <ol className="flex justify-center" aria-label={t("Screens")}>
            {screens.map((s, k) => (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => go(k)}
                  aria-label={t("Screen {n}: {title}", {
                    n: k + 1,
                    title: s.title,
                  })}
                  aria-current={k === i ? "step" : undefined}
                  className="focus-visible:ring-ring/50 flex h-11 min-w-11 items-center justify-center rounded-full px-1 outline-none focus-visible:ring-[3px]"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-200",
                      k === i ? "bg-primary w-6" : "bg-muted-foreground/30 w-2",
                    )}
                  />
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex gap-3">
            {i > 0 && (
              <button
                type="button"
                onClick={() => go(i - 1)}
                aria-label={t("Back")}
                className="bg-card focus-visible:ring-ring/50 inline-flex size-14 shrink-0 items-center justify-center rounded-full border outline-none focus-visible:ring-[3px]"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => (last ? start() : go(i + 1))}
              className="bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
            >
              {last ? t("Start the route") : t("Next")}
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

/**
 * "Your path": the route's phases as a winding map, titles only. Phases
 * alternate left and right of one line and overlap by half a step, so even
 * a 25-phase route fits on about one screen.
 */
function PathMap({ phases }: { phases: RouteIntroData["phases"] }) {
  const t = useT();
  return (
    <div className="relative mt-5">
      <span
        aria-hidden="true"
        className="border-primary/30 absolute top-3 bottom-3 left-1/2 -translate-x-1/2 border-l-[3px] border-dashed"
      />
      <ol
        className="relative grid grid-cols-2 gap-x-5"
        style={{ gridAutoRows: "minmax(1.625rem, auto)" }}
      >
        {phases.map((p, k) => {
          const left = k % 2 === 0;
          const end = k === phases.length - 1;
          return (
            <li
              key={p.title}
              style={{
                gridColumn: left ? 1 : 2,
                gridRow: `${k + 1} / span 2`,
                animationDelay: `${Math.min(k, 20) * 35}ms`,
              }}
              className={cn(
                "animate-rise-in relative flex items-center gap-2 self-center",
                left && "flex-row-reverse text-right",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "ring-background relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums ring-[3px]",
                  left ? "-mr-[1.375rem]" : "-ml-[1.375rem]",
                  p.quickWin
                    ? "bg-reward text-reward-foreground"
                    : end
                      ? "bg-success text-success-foreground"
                      : p.free
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                )}
              >
                {p.quickWin ? (
                  <Star className="size-3" fill="currentColor" />
                ) : end ? (
                  <Trophy className="size-3" />
                ) : (
                  k + 1
                )}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 text-sm leading-tight font-semibold text-balance",
                  left ? "pr-1" : "pl-1",
                  !p.free && !p.quickWin && "text-muted-foreground",
                )}
              >
                <span className="sr-only">
                  {t("Phase {n}: ", { n: k + 1 })}
                </span>
                {p.title}
                {!p.free && !p.quickWin && (
                  <Lock
                    className="ml-1 inline size-3 align-[-1px] opacity-60"
                    aria-label={t("Premium")}
                  />
                )}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="text-muted-foreground mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-reward size-2.5 rounded-full" /> {t("Quick win")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-primary size-2.5 rounded-full" /> {t("Free")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="bg-muted-foreground/40 size-2.5 rounded-full" />{" "}
          {t("Premium")}
        </span>
      </p>
    </div>
  );
}
