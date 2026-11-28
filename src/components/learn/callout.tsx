import { CircleAlert, Lightbulb, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Tr } from "@/components/app/i18n";

const kinds = {
  tip: {
    label: "Tip",
    Icon: Lightbulb,
    box: "bg-success-soft",
    ink: "text-success-ink",
  },
  warning: {
    label: "Heads-up",
    Icon: CircleAlert,
    box: "bg-heads-up-soft",
    ink: "text-heads-up-ink",
  },
  mistake: {
    label: "Common mistake",
    Icon: TriangleAlert,
    box: "bg-mistake-soft",
    ink: "text-mistake-ink",
  },
} as const;

/** Lesson callout. Same shape for all three; colour and icon tell them apart. */
export function Callout({
  kind,
  children,
}: {
  kind: keyof typeof kinds;
  children: ReactNode;
}) {
  const k = kinds[kind];
  return (
    <aside className={cn("flex gap-3 rounded-2xl p-4", k.box)}>
      <k.Icon
        className={cn("mt-0.5 size-5 shrink-0", k.ink)}
        aria-hidden="true"
      />
      <div className="space-y-1">
        <p className={cn("text-sm font-semibold", k.ink)}>
          <Tr>{k.label}</Tr>
        </p>
        <div className="text-[15px] leading-relaxed">{children}</div>
      </div>
    </aside>
  );
}
