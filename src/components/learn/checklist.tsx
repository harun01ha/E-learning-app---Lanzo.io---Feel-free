"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import { haptic } from "./celebrate";

/**
 * Lesson checklist. Big tap targets, a small pop and a light vibration on
 * each tick, and a live "x/y done" counter. State is owned by the parent so
 * it can be saved with the learner's work.
 */
export function Checklist({
  title,
  items,
  checked,
  onChange,
}: {
  title: string;
  items: string[];
  checked: boolean[];
  onChange: (next: boolean[]) => void;
}) {
  const done = checked.filter(Boolean).length;
  const all = done === items.length;

  return (
    <section
      aria-labelledby="checklist-title"
      className="bg-card rounded-2xl border p-4"
    >
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h3 id="checklist-title" className="font-semibold">
          {title}
        </h3>
        <span
          aria-live="polite"
          className={cn(
            "text-sm font-semibold tabular-nums",
            all ? "text-success-ink" : "text-muted-foreground",
          )}
        >
          {done}/{items.length} done
        </span>
      </div>
      <ul className="divide-y">
        {items.map((item, i) => (
          <li key={item}>
            <button
              type="button"
              role="checkbox"
              aria-checked={checked[i]}
              onClick={() => {
                const next = checked.slice();
                next[i] = !next[i];
                if (next[i]) haptic(next.every(Boolean) ? [12, 60, 24] : 12);
                onChange(next);
              }}
              className="focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 py-2 text-left text-[15px] outline-none focus-visible:ring-[3px]"
            >
              <span
                key={String(checked[i])}
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors duration-150 ease-out",
                  checked[i]
                    ? "animate-check-pop border-success bg-success text-success-foreground"
                    : "border-border",
                )}
              >
                {checked[i] && (
                  <Check
                    className="size-4"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                )}
              </span>
              <span className={cn(checked[i] && "text-muted-foreground")}>
                {item}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
