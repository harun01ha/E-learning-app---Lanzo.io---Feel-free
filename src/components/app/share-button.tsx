"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { useT } from "@/components/app/i18n";

/**
 * Share a finished lesson with the phone's share sheet, or copy the text
 * and link where there is none. Plain words only: what was done, never
 * money or income.
 */
export function ShareButton({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}/`;
    if (navigator.share) {
      try {
        await navigator.share({ text, url });
      } catch {
        // Closed the share sheet: nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: nothing more we can do quietly.
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        "focus-visible:ring-ring/50 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]",
        className,
      )}
    >
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Share2 className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {copied ? t("Link copied") : t("Share your progress")}
      </span>
    </button>
  );
}
