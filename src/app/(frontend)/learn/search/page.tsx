import { Search } from "lucide-react";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Shark } from "@/components/app/shark";
import { Screen } from "@/components/app/screen";
import { type Holder, SearchHitLink } from "@/components/app/search-hit";
import { getLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import { loadCatalog } from "@/lib/learn/catalog";
import { searchLessons } from "@/lib/learn/lesson";
import { lessonsOf } from "@/lib/learn/route-math";
import { normalize, stem } from "@/lib/learn/search";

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
        const locale = await getLocale();
        const t = translator(locale);
        const [{ routes, setup }, hits] = await Promise.all([
          loadCatalog(locale),
          searchLessons(q, locale),
        ]);
        // Every route each lesson lives in. Routes whose name matches the
        // search come first ("dropship" → Shopify dropshipping), so shared
        // basics open in the route the learner is looking for.
        const wanted = normalize(q)
          .split(" ")
          .filter((w) => w.length >= 3);
        const matches = (name: string) =>
          wanted.some((w) => normalize(name).includes(stem(w)));
        const ordered = (setup ? [setup, ...routes] : routes)
          .map((r, i) => ({ r, i }))
          .sort(
            (a, b) =>
              Number(matches(b.r.name)) - Number(matches(a.r.name)) ||
              a.i - b.i,
          )
          .map(({ r }) => r);
        const home = new Map<string, Holder[]>();
        for (const r of ordered)
          for (const l of lessonsOf(r)) {
            const list = home.get(l.slug) ?? [];
            if (!list.some((h) => h.route === r.slug))
              list.push({ route: r.slug, name: r.name });
            home.set(l.slug, list);
          }
        const found = hits.filter((h) => home.has(h.slug));

        return (
          <Screen title={t("Search lessons")}>
            <form role="search" action="/learn/search" className="mt-4">
              <label htmlFor="q" className="sr-only">
                {t("Search lessons")}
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
                  placeholder={t("For example: profit, Etsy, thumbnails")}
                  autoComplete="off"
                  className="bg-card placeholder:text-muted-foreground focus-visible:ring-ring/50 h-13 w-full rounded-full border pr-4 pl-12 text-base outline-none focus-visible:ring-[3px]"
                />
              </div>
            </form>

            {q.length >= 2 && (
              <p className="text-muted-foreground mt-4 text-sm" role="status">
                {found.length
                  ? found.length === 1
                    ? t("1 lesson found")
                    : t("{n} lessons found", { n: found.length })
                  : t("No lessons found. Try a shorter or different word.")}
              </p>
            )}

            {q.length >= 2 && !found.length && (
              <Shark moment="no-results" size="sm" className="mt-4" />
            )}

            <ul className="mt-3 space-y-3">
              {found.map((h) => (
                <li key={h.slug}>
                  <SearchHitLink {...h} holders={home.get(h.slug)!} />
                </li>
              ))}
            </ul>
          </Screen>
        );
      }}
    </Gate>
  );
}
