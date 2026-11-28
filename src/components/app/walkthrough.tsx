"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { type Pose, poseSrc } from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { useJourney } from "./journey";
import { useProgress } from "./progress";
import { localDay } from "@/lib/learn/local-day";
import { useT } from "@/components/app/i18n";

const TOUR_KEY = "obapp:tour";

export const TOUR: { pose: Pose; title: string; text: string }[] = [
  {
    pose: "hello",
    title: "Hey, I'm Lanzo",
    text: "I'll take you from zero to your first online business. 8 quick questions find the route that fits you.",
  },
  {
    pose: "go",
    title: "Every lesson ends with a real action",
    text: "A short lesson, then one thing you do today. Done actions unlock packs of templates and spreadsheets.",
  },
  {
    pose: "win",
    title: "A few lessons a week is enough",
    text: "Pick a weekly goal. Busy week? A rest week keeps your streak. No daily guilt.",
  },
];

export function tourSeen() {
  try {
    return localStorage.getItem(TOUR_KEY) !== null;
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    localStorage.setItem(TOUR_KEY, localDay());
  } catch {
    // Storage blocked: it may show again next time, which is fine.
  }
}

/**
 * "How the app works", told by the shark in 3 short screens. Opens by
 * itself the first time someone lands on Home, and again from Profile.
 * One idea per screen, Skip always there, swipe or buttons to move.
 */
export function Walkthrough({
  auto = false,
  open: openProp,
  onClose,
}: {
  /** Open by itself if the learner hasn't seen it yet. */
  auto?: boolean;
  open?: boolean;
  onClose?: () => void;
}) {
  const t = useT();
  const [autoOpen, setAutoOpen] = useState(false);
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const touch = useRef<number | null>(null);
  const journey = useJourney();
  const open = openProp ?? autoOpen;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- whether it was seen is only known in the browser
    if (auto && !tourSeen()) setAutoOpen(true);
  }, [auto]);

  // On a new phone the account's copy arrives a moment after Home opens. If
  // it says this learner already saw the tour (or already took the quiz),
  // close it again before they get past the first screen.
  const progress = useProgress();
  useEffect(() => {
    if (!autoOpen || i > 0) return;
    if (
      tourSeen() ||
      journey?.quizDone ||
      Object.keys(progress?.done ?? {}).length
    )
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reacts to the account's copy arriving
      setAutoOpen(false);
  }, [autoOpen, i, journey, progress]);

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
    markSeen();
    setAutoOpen(false);
    onClose?.();
  };

  const go = (to: number) => {
    if (to < 0 || to >= TOUR.length) return;
    feedback("select");
    setI(to);
  };

  const last = i === TOUR.length - 1;
  const finish = () => {
    feedback("complete");
    // Back to Home, where the quiz card and the routes are (no separate
    // quiz screen: founder's call, 2026-11-13).
    close();
  };
  const s = TOUR[i];

  return (
    <dialog
      ref={dialog}
      onClose={close}
      aria-labelledby="tour-title"
      className="bg-background text-foreground m-0 h-dvh max-h-none w-full max-w-none p-0 backdrop:bg-transparent"
    >
      <div
        className="mx-auto flex h-full max-w-md flex-col px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (dx < -50) go(i + 1);
          if (dx > 50) go(i - 1);
        }}
      >
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-sm tabular-nums">
            {t("{n} of {total}", { n: i + 1, total: TOUR.length })}
          </p>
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
          className="animate-rise-in flex flex-1 flex-col items-center justify-center text-center"
        >
          <Image
            src={poseSrc(s.pose)}
            alt=""
            width={220}
            height={220}
            unoptimized
            priority
            draggable={false}
            className="animate-shark-pop size-[220px] select-none"
          />
          <h2
            id="tour-title"
            ref={heading}
            tabIndex={-1}
            className="font-display mt-6 text-3xl leading-tight font-bold outline-none"
          >
            {t(s.title)}
          </h2>
          <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
            {t(s.text)}
          </p>
        </div>

        <ol className="flex justify-center" aria-label={t("Screens")}>
          {TOUR.map((stop, k) => (
            <li key={stop.title}>
              <button
                type="button"
                onClick={() => go(k)}
                aria-label={t("Screen {n}: {title}", {
                  n: k + 1,
                  title: t(stop.title),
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
            onClick={() => (last ? finish() : go(i + 1))}
            className="bg-primary text-primary-foreground focus-visible:ring-ring/50 inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full text-base font-semibold outline-none focus-visible:ring-[3px]"
          >
            {last
              ? journey?.quizDone
                ? t("Let's build")
                : t("Let's start")
              : t("Next")}
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

/** "How the app works" in Profile: replays the walkthrough. */
export function TourButton({ className }: { className?: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "focus-visible:ring-ring/50 bg-card flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-2 text-left outline-none focus-visible:ring-[3px]",
          className,
        )}
      >
        <Image
          src={poseSrc("hello")}
          alt=""
          width={24}
          height={24}
          unoptimized
          className="size-6 shrink-0"
        />
        <span className="min-w-0 flex-1 font-medium">
          {t("How the app works")}
        </span>
        <ArrowRight
          className="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
      </button>
      <Walkthrough open={open} onClose={() => setOpen(false)} />
    </>
  );
}
