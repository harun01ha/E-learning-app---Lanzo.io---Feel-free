"use client";

import { Bell, BellOff, Flame } from "lucide-react";
import { useState } from "react";

import { FreezeBadge } from "./badges";
import { useT } from "@/components/app/i18n";

/**
 * Gentle daily nudge. Reminders are OFF until the learner turns them on,
 * and one tap turns them off again. No guilt, no countdown.
 */
export function StreakNudge({
  days,
  freezes,
  doneToday,
}: {
  days: number;
  freezes: number;
  doneToday: boolean;
}) {
  const t = useT();
  const [reminders, setReminders] = useState(false);

  return (
    <section className="bg-reward-soft flex flex-col gap-3 rounded-3xl p-4">
      <div className="flex items-start gap-3">
        <Flame
          className="text-reward-ink mt-0.5 size-6 shrink-0"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold">
            {doneToday
              ? `${days + 1} days in a row. Nice work.`
              : `Keep your ${days}-day streak going`}
          </p>
          <p className="text-muted-foreground text-sm leading-snug">
            {doneToday
              ? t("Come back tomorrow to keep it going.")
              : t("One step today is enough. Even 5 minutes counts.")}
          </p>
          <FreezeBadge count={freezes} />
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={reminders}
        onClick={() => setReminders(!reminders)}
        className="bg-card focus-visible:ring-ring/50 inline-flex h-11 items-center justify-between gap-3 rounded-full px-4 text-sm font-medium outline-none focus-visible:ring-[3px]"
      >
        <span className="inline-flex items-center gap-2">
          {reminders ? (
            <Bell className="size-4" aria-hidden="true" />
          ) : (
            <BellOff className="size-4" aria-hidden="true" />
          )}
          Daily reminder
        </span>
        <span className="text-muted-foreground">
          {reminders ? t("On, 7 pm") : t("Off")}
        </span>
      </button>
    </section>
  );
}
