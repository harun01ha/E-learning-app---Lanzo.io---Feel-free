"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * On phones, a "Find your business" bar slides up from the bottom once the big
 * button at the top has scrolled away, and hides again near the end of the
 * page where the closing button is. Watches elements by id.
 */
export function StickyStart({
  heroId,
  endId,
}: {
  heroId: string;
  endId: string;
}) {
  const [heroGone, setHeroGone] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const end = document.getElementById(endId);
    if (!("IntersectionObserver" in window) || !hero) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero)
          setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === end) setAtEnd(e.isIntersecting);
      }
    });
    io.observe(hero);
    if (end) io.observe(end);
    return () => io.disconnect();
  }, [heroId, endId]);

  const shown = heroGone && !atEnd;
  return (
    <div
      aria-hidden={!shown}
      className={cn(
        "bg-background/90 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out lg:hidden",
        shown ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <a
        href={`#${heroId}`}
        onClick={() => track("start_free_tapped", { from: "sticky_bar" })}
        tabIndex={shown ? undefined : -1}
        className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring/50 mx-auto flex h-13 max-w-md items-center justify-center gap-2 rounded-full px-6 text-base font-semibold shadow-lg outline-none focus-visible:ring-[3px]"
      >
        Find your business · free quiz
        <ArrowRight className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}
