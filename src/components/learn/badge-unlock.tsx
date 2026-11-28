"use client";

import { Award, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { chime, haptic } from "./celebrate";
import { Confetti } from "./confetti";
import { useT } from "@/components/app/i18n";

/**
 * The "badge unlocked" moment at the end of a phase. In the preview it opens
 * from a finished phase's badge so it can be seen again.
 */
export function BadgeUnlock({
  badge,
  phase,
  milestone,
}: {
  badge: string;
  phase: number;
  milestone: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      haptic([20, 80, 30]);
      chime();
    }
    if (!open && d.open) d.close();
    // A screen left open is kept hidden when the learner moves to another
    // page (so Back returns to it). A hidden modal still blocks every tap on
    // the new page, so it closes whenever its screen is hidden or removed.
    return () => {
      if (d.open) d.close();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-reward-soft text-reward-ink focus-visible:ring-ring/50 inline-flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold outline-none focus-visible:ring-[3px]"
      >
        <Award className="size-4" aria-hidden="true" />
        {badge} badge
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-labelledby="badge-title"
        className="bg-card text-card-foreground backdrop:bg-foreground/40 m-auto w-[min(22rem,calc(100%-2rem))] rounded-3xl p-6 text-center"
      >
        <Confetti fire={open} />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t("Close")}
          className="focus-visible:ring-ring/50 absolute top-3 right-3 flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <span className="animate-check-pop bg-reward text-reward-foreground mx-auto flex size-24 items-center justify-center rounded-full">
          <Award className="size-12" aria-hidden="true" />
        </span>
        <p className="text-reward-ink mt-4 text-xs font-semibold tracking-wide uppercase">
          Phase {phase} complete · +200 XP
        </p>
        <h2 id="badge-title" className="font-display mt-1 text-2xl font-bold">
          You&apos;re a {badge}
        </h2>
        <p className="text-muted-foreground mt-2 text-[15px] leading-relaxed">
          {milestone}.
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="bg-primary text-primary-foreground focus-visible:ring-ring/50 mt-5 h-12 w-full rounded-full font-semibold outline-none focus-visible:ring-[3px]"
        >
          Start Phase {phase + 1}
        </button>
      </dialog>
    </>
  );
}
