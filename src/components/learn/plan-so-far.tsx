"use client";

import { NotebookPen } from "lucide-react";
import { useSyncExternalStore } from "react";

import { loadSaved } from "./celebrate";
import { useT } from "@/components/app/i18n";

export const PROFIT_SHEET_KEY = "obapp:preview:the-profit-sheet";

export type SavedLessonWork = { checked: boolean[]; note: string };

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};

/**
 * "Your plan so far": the learner's own notes, shown back on the roadmap so
 * the app holds something they built. Earlier entries are sample text.
 */
export function PlanSoFar() {
  const t = useT();
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(PROFIT_SHEET_KEY) ?? "",
    () => "",
  );
  const note = raw
    ? loadSaved<SavedLessonWork>(PROFIT_SHEET_KEY, { checked: [], note: "" })
        .note
    : "";

  const entries = [
    {
      lesson: "Your money plan",
      text: t("Sample: total budget $500, hard stop $450."),
    },
    {
      lesson: "Your weekly time plan",
      text: t("Sample: 5 hours a week, Tue and Thu evenings, Sat morning."),
    },
    ...(note ? [{ lesson: "The profit sheet", text: note }] : []),
  ];

  return (
    <section aria-labelledby="plan" className="bg-card rounded-3xl border p-5">
      <h2
        id="plan"
        className="font-display flex items-center gap-2 text-lg font-bold"
      >
        <NotebookPen className="text-primary-ink size-5" aria-hidden="true" />
        {t("Your plan so far")}
      </h2>
      <ul className="mt-3 space-y-3">
        {entries.map((e) => (
          <li key={e.lesson} className="bg-muted rounded-2xl p-3">
            <p className="text-muted-foreground text-xs font-semibold">
              {e.lesson}
            </p>
            <p className="mt-0.5 text-[15px] leading-snug whitespace-pre-line">
              {e.text}
            </p>
          </li>
        ))}
      </ul>
      {!note && (
        <p className="text-muted-foreground mt-3 text-sm">
          {t("Your profit sheet note will appear here when you write it.")}
        </p>
      )}
    </section>
  );
}
