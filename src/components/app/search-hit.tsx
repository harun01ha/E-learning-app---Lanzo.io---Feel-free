"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { lessonHref } from "@/lib/learn/route-math";

import { useJourney } from "./journey";
import { plural } from "@/lib/i18n/translate";
import { useT } from "./i18n";

export type Holder = { route: string; name: string };

/**
 * One search result. A basics lesson can sit in several routes; it opens in
 * the learner's own route when it's one of them, otherwise in the route that
 * best matches the search.
 */
export function SearchHitLink({
  slug,
  title,
  summary,
  holders,
}: {
  slug: string;
  title: string;
  summary: string;
  holders: Holder[];
}) {
  const chosen = useJourney()?.chosen;
  const where = holders.find((h) => h.route === chosen) ?? holders[0];
  const others = holders.length - 1;
  const t = useT();
  return (
    <Link
      href={lessonHref(where.route, slug)}
      className="bg-card focus-visible:ring-ring/50 flex items-center gap-3 rounded-3xl border p-4 outline-none focus-visible:ring-[3px]"
    >
      <span className="min-w-0 flex-1">
        <span className="text-muted-foreground block text-xs font-semibold">
          {where.name}
          {others > 0 &&
            ` · ${plural(
              t,
              others,
              "basics shared with {n} other route",
              "basics shared with {n} other routes",
            )}`}
        </span>
        <span className="block font-semibold [overflow-wrap:anywhere]">
          {title}
        </span>
        {summary && (
          <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-sm">
            {summary}
          </span>
        )}
      </span>
      <ArrowRight
        className="text-muted-foreground size-4 shrink-0"
        aria-hidden="true"
      />
    </Link>
  );
}
