import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { RouteArt } from "@/components/app/route-art";
import { RouteProgressChip } from "@/components/app/route-progress";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import {
  formatDuration,
  lessonsOf,
  totalMinutes,
} from "@/lib/learn/route-math";
import type { RouteNode } from "@/lib/learn/types";

export const metadata = { title: "Routes" };

export default function RoutesPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/routes">{() => <Catalog />}</Gate>
    </Suspense>
  );
}

async function Catalog() {
  const { routes } = await loadCatalog();
  return (
    <Screen title="Choose your route" search wide>
      <p className="text-muted-foreground mt-2 text-base leading-relaxed">
        Each route is one online business, from zero to your first launch. Pick
        one and follow it step by step. You can switch any time.
      </p>
      <ul className="mt-6 space-y-4 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0 xl:grid-cols-3">
        {routes.map((r) => (
          <li key={r.slug}>
            <RouteCard route={r} />
          </li>
        ))}
      </ul>
    </Screen>
  );
}

function budgetText(b: RouteNode["budget"]): string | null {
  if (!b) return null;
  if (b.min != null && b.max != null) return `$${b.min} to $${b.max}`;
  if (b.min != null) return `From $${b.min}`;
  return `Up to $${b.max}`;
}

function RouteCard({ route }: { route: RouteNode }) {
  const lessons = lessonsOf(route);
  const budget = budgetText(route.budget);
  const free = route.phases.some((p) => p.free);
  // One line of facts, the same order on every card.
  const facts = [
    `${lessons.length} lessons`,
    formatDuration(totalMinutes(lessons)),
    budget && `${budget} to start`,
    free && "Free to start",
  ].filter(Boolean);

  return (
    <Link
      href={`/learn/routes/${route.slug}`}
      className="group bg-card focus-visible:ring-ring/50 flex h-full flex-col rounded-3xl border p-5 transition-shadow duration-200 ease-out outline-none hover:shadow-md focus-visible:ring-[3px]"
    >
      <RouteArt slug={route.slug} className="mb-4 h-24" />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {route.track && (
          <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-semibold">
            {route.track}
          </span>
        )}
        <RouteProgressChip lessons={lessons.map((l) => l.slug)} />
      </div>
      <h2 className="font-display mt-2 text-xl font-bold">{route.name}</h2>
      {route.summary && (
        <p className="text-muted-foreground mt-1 text-base leading-snug">
          {route.summary}
        </p>
      )}
      <p className="text-muted-foreground mt-3 text-sm font-medium">
        {facts.join(" · ")}
      </p>
      <span className="text-primary-ink mt-auto inline-flex h-11 items-center gap-2 self-start pt-4 text-sm font-semibold lg:h-auto lg:pt-6">
        See the roadmap
        <ArrowRight
          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
