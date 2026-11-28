import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { RouteArt } from "@/components/app/route-art";
import { RoadmapView } from "@/components/app/roadmap-view";
import { RouteIntro } from "@/components/app/route-intro";
import { getLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import { findRoute, loadCatalog } from "@/lib/learn/catalog";
import { introData, outline } from "@/lib/learn/route-math";

export const metadata = { title: "Roadmap" };

export default function RoadmapPage({
  params,
}: PageProps<"/learn/routes/[route]">) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Roadmap params={params} />
    </Suspense>
  );
}

async function Roadmap({
  params,
}: {
  params: PageProps<"/learn/routes/[route]">["params"];
}) {
  const { route: slug } = await params;
  return (
    <Gate next={`/learn/routes/${slug}`}>
      {async (viewer) => {
        const locale = await getLocale();
        const t = translator(locale);
        const catalog = await loadCatalog(locale);
        const route = findRoute(catalog, slug);
        if (!route) notFound();
        const setup =
          catalog.setup && catalog.setup.slug !== route.slug
            ? outline(catalog.setup)
            : null;
        return (
          <main className="mx-auto w-full max-w-xl flex-1 px-4 pt-3 pb-48 lg:max-w-6xl lg:px-10 lg:pt-6 lg:pb-16">
            <Link
              href="/learn/routes"
              className="text-muted-foreground focus-visible:ring-ring/50 -ml-2 inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm outline-none focus-visible:ring-[3px]"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
              {t("All routes")}
            </Link>
            <RoadmapView
              header={
                <header className="mt-1 space-y-2">
                  <RouteArt slug={route.slug} className="mb-3 h-32" />
                  {route.track && (
                    <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                      {route.track}
                    </p>
                  )}
                  <h1 className="font-display text-3xl leading-tight font-bold">
                    {route.name}
                  </h1>
                  {route.summary && (
                    <p
                      data-summary
                      className="text-muted-foreground text-base leading-relaxed"
                    >
                      {route.summary}
                    </p>
                  )}
                  <RouteIntro data={introData(route, t)} />
                </header>
              }
              route={outline(route)}
              setup={setup}
              access={viewer.access}
              modules={route.phases.map((p) =>
                p.modules.map((m) => ({
                  title: m.title,
                  lessons: m.lessons.map((l) => l.slug),
                })),
              )}
            />
          </main>
        );
      }}
    </Gate>
  );
}
