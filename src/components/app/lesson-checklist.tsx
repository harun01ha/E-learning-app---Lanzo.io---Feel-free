"use client";

import { Check } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

import { feedback } from "./feedback";
import { useT } from "@/components/app/i18n";

/**
 * A checklist with real checkboxes: big rows to tap, a tick mark (not just a
 * colour) for done items, and a quiet "2 of 3 done" count. Tapping again
 * unticks, so mistakes are easy to fix.
 */
export function LessonChecklist({
  items,
  checked,
  onChange,
}: {
  items: string[];
  checked: boolean[];
  onChange: (next: boolean[]) => void;
}) {
  const t = useT();
  const id = useId();
  const done = checked.filter(Boolean).length;
  const all = done === items.length;

  return (
    <fieldset className="bg-card rounded-2xl border px-4 pt-3 pb-1">
      <legend className="sr-only">{t("Checklist")}</legend>
      <p
        aria-live="polite"
        className={cn(
          "text-sm font-semibold tabular-nums",
          all ? "text-success-ink" : "text-muted-foreground",
        )}
      >
        {all ? t("All done") : `${done} of ${items.length} done`}
      </p>
      <ul className="divide-y">
        {items.map((item, i) => {
          const on = checked[i] ?? false;
          const inputId = `${id}-${i}`;
          return (
            <li key={i}>
              <label
                htmlFor={inputId}
                className="flex min-h-14 cursor-pointer items-start gap-3 py-3"
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={on}
                  onChange={() => {
                    const next = items.map((_, k) => checked[k] ?? false);
                    next[i] = !on;
                    if (next[i]) feedback("tick");
                    onChange(next);
                  }}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "peer-focus-visible:ring-ring/50 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border-2 peer-focus-visible:ring-[3px]",
                    on
                      ? "border-success bg-success text-success-foreground"
                      : "border-muted-foreground/50 bg-background",
                  )}
                >
                  {on && <Check className="size-4" strokeWidth={3} />}
                </span>
                <span className="text-base leading-snug">{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
