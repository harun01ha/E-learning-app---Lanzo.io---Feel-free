import { Award, Flame, Snowflake, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

/** Streak counter. Gold only when today's step is done. */
export function StreakBadge({
  days,
  doneToday,
  className,
}: {
  days: number;
  doneToday: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold tabular-nums",
        doneToday
          ? "bg-reward text-reward-foreground"
          : "bg-reward-soft text-reward-ink",
        className,
      )}
      aria-label={`${days}-day streak${doneToday ? ", today done" : ""}`}
    >
      <Flame className="size-4" aria-hidden="true" />
      {days}
    </span>
  );
}

export function FreezeBadge({ count }: { count: number }) {
  return (
    <span className="text-muted-foreground inline-flex items-center gap-1 text-xs font-medium">
      <Snowflake className="size-3.5" aria-hidden="true" />
      {count} streak freeze{count === 1 ? "" : "s"} ready
    </span>
  );
}

export function XpChip({ xp, level }: { xp: number; level: number }) {
  return (
    <span
      className="bg-primary-soft text-primary-ink inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold tabular-nums"
      aria-label={`Level ${level}, ${xp} XP`}
    >
      <Sparkles className="size-4" aria-hidden="true" />
      Lv {level} · {xp} XP
    </span>
  );
}

/** A phase badge: gold medal when earned, outline when still to come. */
export function PhaseBadge({
  name,
  earned,
  size = "md",
}: {
  name: string;
  earned: boolean;
  size?: "md" | "lg";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold",
        size === "lg" ? "h-10 px-4 text-base" : "h-7 px-2.5 text-xs",
        earned
          ? "bg-reward-soft text-reward-ink"
          : "border-border text-muted-foreground border border-dashed",
      )}
    >
      <Award
        className={size === "lg" ? "size-5" : "size-3.5"}
        aria-hidden="true"
      />
      {earned ? name : `Badge: ${name}`}
    </span>
  );
}
