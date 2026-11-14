"use client";

import { ProgressBar } from "@/components/learn/progress";
import { percentDone } from "@/lib/learn/route-math";

import { useProgress } from "./progress";

/** "Not started" or "You're 12% in", from this device's progress. */
export function RouteProgressChip({ lessons }: { lessons: string[] }) {
  const progress = useProgress();
  if (!progress) return <span className="h-5" aria-hidden="true" />;
  const percent = percentDone(lessons, progress.done);
  if (!percent)
    return (
      <span className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
        Not started
      </span>
    );
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      <span className="text-success-ink text-xs font-semibold tracking-wide whitespace-nowrap uppercase">
        You&apos;re {percent}% in
      </span>
      <ProgressBar
        value={percent}
        label="Route progress"
        className="w-20 max-w-full"
      />
    </span>
  );
}
