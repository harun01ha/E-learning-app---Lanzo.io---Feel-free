"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";

import {
  MOMENTS,
  type Moment,
  type Pose,
  pickLine,
  poseSrc,
} from "@/lib/mascot/mascot";
import { cn } from "@/lib/utils";

import { playSound } from "./feedback";
import { useSettings } from "./settings";
import { useT } from "@/components/app/i18n";

const SIZES = { sm: 72, md: 112, lg: 168 } as const;

/**
 * The shark with one short line. It pops in, floats gently, and reacts when
 * tapped (a wiggle, a soft bubble and its next line). Hidden when the learner
 * turns the shark off in Settings; no animation with reduced motion.
 *
 * - `moment` picks the pose, the lines and the sound from MOMENTS.
 * - `seed` keeps the same line for the same page (a lesson slug, a day).
 * Screens play the moment's sound themselves (MOMENTS[moment].cue), so it
 * still plays when the shark is turned off.
 */
export function Shark({
  moment,
  seed = "",
  size = "md",
  pose,
  line,
  layout = "row",
  fallback = null,
  className,
}: {
  moment: Moment;
  seed?: string;
  size?: keyof typeof SIZES;
  /** Override the moment's pose. */
  pose?: Pose;
  /** Override the line (no tapping through lines then). */
  line?: string;
  /** Bubble beside the shark (row) or above it (stack). */
  layout?: "row" | "stack";
  /** Shown instead when the shark is turned off. */
  fallback?: ReactNode;
  className?: string;
}) {
  const t = useT();
  const settings = useSettings();
  const spec = MOMENTS[moment];
  const [turn, setTurn] = useState(0);
  const [wiggle, setWiggle] = useState(0);
  if (settings && settings.mascot === false) return fallback;

  const text = line ?? pickLine(moment, seed, turn);
  const px = SIZES[size];
  const canTalk = !line && spec.lines.length > 1;

  const onTap = () => {
    setWiggle((w) => w + 1);
    playSound("shark");
    if (canTalk) setTurn((n) => n + 1);
  };

  return (
    <div
      className={cn(
        "flex gap-3",
        // Very narrow screens (200% zoom): the bubble moves under the shark
        // instead of squeezing to one letter per line.
        layout === "row"
          ? "items-end max-[300px]:flex-col max-[300px]:items-start"
          : "flex-col-reverse items-center",
        className,
      )}
    >
      <button
        type="button"
        onClick={onTap}
        aria-label={
          canTalk ? t("Tap Lanzo for another tip") : t("Lanzo the shark")
        }
        className="focus-visible:ring-ring/50 shrink-0 rounded-3xl outline-none focus-visible:ring-[3px]"
      >
        <span
          key={wiggle}
          className={cn(
            "block",
            wiggle ? "animate-shark-wiggle" : "animate-shark-pop",
          )}
        >
          <Image
            src={poseSrc(pose ?? spec.pose)}
            alt=""
            width={px}
            height={px}
            unoptimized
            priority={size === "lg"}
            draggable={false}
            className="animate-shark-float select-none"
            style={{ width: px, height: px }}
          />
        </span>
      </button>
      <p
        aria-live="polite"
        className={cn(
          "bg-card animate-rise-in relative min-w-0 rounded-2xl border px-4 py-3 text-base leading-snug font-medium shadow-xs",
          layout === "row"
            ? "mb-6 rounded-bl-md max-[300px]:mb-0"
            : "rounded-b-md text-center",
        )}
      >
        {t(text)}
      </p>
    </div>
  );
}

/** Just the shark, no line: for small spots like a wrong answer. */
export function SharkPose({
  pose,
  size = 56,
  className,
}: {
  pose: Pose;
  size?: number;
  className?: string;
}) {
  const settings = useSettings();
  if (settings && settings.mascot === false) return null;
  return (
    <Image
      src={poseSrc(pose)}
      alt=""
      width={size}
      height={size}
      unoptimized
      draggable={false}
      className={cn("animate-shark-pop shrink-0 select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}
