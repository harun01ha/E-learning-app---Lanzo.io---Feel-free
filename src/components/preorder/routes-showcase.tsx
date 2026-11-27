"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { RouteArt } from "@/components/app/route-art";
import { cn } from "@/lib/utils";

import { showcaseRoutes, tracks, type Track } from "./routes";

export function RoutesShowcase() {
  const [track, setTrack] = useState<Track | "All">("All");
  const shown =
    track === "All"
      ? showcaseRoutes
      : showcaseRoutes.filter((r) => r.track === track);

  return (
    <div>
      <div
        role="group"
        aria-label="Show routes by type"
        className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {(["All", ...tracks] as const).map((t) => {
          const count =
            t === "All"
              ? showcaseRoutes.length
              : showcaseRoutes.filter((r) => r.track === t).length;
          const active = t === track;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setTrack(t)}
              className={cn(
                "focus-visible:ring-ring/50 inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 outline-none focus-visible:ring-[3px]",
                active
                  ? "bg-foreground text-background border-transparent"
                  : "bg-card hover:bg-muted",
              )}
            >
              {t}
              <span
                className={cn(
                  "text-xs tabular-nums",
                  active ? "opacity-70" : "text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul
        key={track}
        className="-mx-4 mt-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3"
      >
        {shown.map((r, i) => (
          <li
            key={r.slug}
            style={{ animationDelay: `${i * 60}ms` }}
            className="animate-rise-in w-[78%] shrink-0 snap-start sm:w-auto"
          >
            {/* Every route card starts the app, exactly like "Start free". */}
            <Link
              href="/learn"
              aria-label={`${r.name}: start free`}
              className="bg-card group focus-visible:ring-ring/50 block h-full rounded-3xl border p-2 transition-transform duration-200 ease-out outline-none hover:-translate-y-1 focus-visible:ring-[3px]"
            >
              <RouteArt
                slug={r.slug}
                className="h-32 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <div className="p-3">
                <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  {r.track} · {r.phases} phases
                </p>
                <h3 className="font-display mt-1 text-lg leading-tight font-bold">
                  {r.name}
                </h3>
                <p className="text-muted-foreground mt-1 text-[15px] leading-snug">
                  {r.line}
                </p>
                <span className="text-primary-ink mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                  Start free
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-2 text-sm sm:hidden">
        Swipe to see them all.
      </p>
    </div>
  );
}
