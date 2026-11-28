"use client";

import { ProgressBar } from "@/components/learn/progress";
import { percentDone } from "@/lib/learn/route-math";

import { useProgress } from "./progress";
import { useT } from "@/components/app/i18n";

/** "Not started" or "You're 12% in", from this device's progress. */
export function RouteProgressChip({ lessons }: { lessons: string[] }) {
  const t = useT();
  const progress = useProgress();
  if (!progress) return <span className="h-5" aria-hidden="true" />;
  const percent = percentDone(lessons, progress.done);
  if (!percent)
    return (
      <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
        {t("Not started")}
      </span>
    );
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      <span className="text-success-ink text-xs font-semibold tracking-wide whitespace-nowrap uppercase">
        {t("You're {n}% in", { n: percent })}
      </span>
      <ProgressBar
        value={percent}
        label={t("Route progress")}
        className="w-20 max-w-full"
      />
    </span>
  );
}
