"use client";

import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useT } from "@/components/app/i18n";

const MAX = 600;

/**
 * The learner's task note. Saves itself shortly after they stop typing and
 * says so ("Saving…" → "Saved"). The parent decides where it is stored.
 */
export function NoteBox({
  label,
  hint,
  placeholder,
  value,
  onSave,
}: {
  label: string;
  hint: string;
  placeholder: string;
  value: string;
  onSave: (text: string) => boolean;
}) {
  const t = useT();
  const id = useId();
  const [text, setText] = useState(value);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    value ? "saved" : "idle",
  );
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (next: string) => {
    setText(next);
    setStatus("saving");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStatus(onSave(next) ? "saved" : "error");
    }, 600);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        <span
          aria-live="polite"
          className="text-muted-foreground inline-flex items-center gap-1 text-xs"
        >
          {status === "saving" && (
            <>
              <LoaderCircle
                className="size-3.5 animate-spin"
                aria-hidden="true"
              />
              {t("Saving…")}
            </>
          )}
          {status === "saved" && (
            <>
              <Check className="text-success-ink size-3.5" aria-hidden="true" />
              {t("Saved to your plan")}
            </>
          )}
          {status === "error" && t("Couldn't save in this browser")}
        </span>
      </div>
      <textarea
        id={id}
        value={text}
        maxLength={MAX}
        rows={5}
        placeholder={placeholder}
        aria-describedby={`${id}-hint`}
        onChange={(e) => change(e.target.value)}
        className="bg-background placeholder:text-muted-foreground focus-visible:ring-ring/50 w-full resize-y rounded-xl border p-3 text-[15px] leading-relaxed outline-none focus-visible:ring-[3px]"
      />
      <p
        id={`${id}-hint`}
        className="text-muted-foreground flex justify-between gap-3 text-xs"
      >
        <span>{hint}</span>
        <span className="tabular-nums">
          {text.length}/{MAX}
        </span>
      </p>
    </div>
  );
}
