import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Shark } from "@/components/app/shark";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { searchLessons } from "@/lib/learn/lesson";
import { lessonHref, lessonsOf } from "@/lib/learn/route-math";

export const metadata = { title: "Search" };

type SearchParams = PageProps<"/learn/search">["searchParams"];

export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <SearchScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchScreen({ searchParams }: { searchParams: SearchParams }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  return (
    <Gate next={`/learn/search${q ? `?q=${encodeURIComponent(q)}` : ""}`}>
      {async () => {
        const [{ routes, setup }, hits] = await Promise.all([
          loadCatalog(),
          searchLessons(q),
        ]);
        // Where each lesson lives: its first route, for the link and label.
        const home = new Map<string, { route: string; name: string }>();
        for (const r of setup ? [setup, ...routes] : routes)
          for (const l of lessonsOf(r))
            if (!home.has(l.slug))
              home.set(l.slug, { route: r.slug, name: r.name });
        const found = hits.filter((h) => home.has(h.slug));

        return (
          <Screen title="Search lessons">
            <form role="search" action="/learn/search" className="mt-4">
              <label htmlFor="q" className="sr-only">
                Search lessons
              </label>
              <div className="relative">
                <Search
                  className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="q"
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="For example: profit, Etsy, thumbnails"
                  autoComplete="off"
                  className="bg-card placeholder:text-muted-foreground focus-visible:ring-ring/50 h-13 w-full rounded-full border pr-4 pl-12 text-base outline-none focus-visible:ring-[3px]"
                />
              </div>
            </form>

            {q.length >= 2 && (
              <p className="text-muted-foreground mt-4 text-sm" role="status">
                {found.length
                  ? `${found.length} lesson${found.length === 1 ? "" : "s"} found`
                  : "No lessons found. Try a shorter or different word."}
              </p>
            )}

            {q.length >= 2 && !found.length && (
              <Shark moment="no-results" size="sm" className="mt-4" />
            )}

            <ul className="mt-3 space-y-3">
              {found.map((h) => {
                const where = home.get(h.slug)!;
                return (
                  <li key={h.slug}>
                    <Link
                      href={lessonHref(where.route, h.slug)}
                      className="bg-card focus-visible:ring-ring/50 flex items-center gap-3 rounded-3xl border p-4 outline-none focus-visible:ring-[3px]"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="text-muted-foreground block text-xs font-semibold">
                          {where.name}
                        </span>
                        <span className="block font-semibold">{h.title}</span>
                        {h.summary && (
                          <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-sm">
                            {h.summary}
                          </span>
                        )}
                      </span>
                      <ArrowRight
                        className="text-muted-foreground size-4 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Screen>
        );
      }}
    </Gate>
  );
}
