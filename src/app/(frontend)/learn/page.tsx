import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { MedalUnlock } from "@/components/app/medal-unlock";
import { Greeting } from "@/components/app/greeting";
import { Screen } from "@/components/app/screen";
import { getLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import { loadFirstPaint } from "@/lib/learn/first-paint";
import { loadCatalog } from "@/lib/learn/catalog";
import { loadPacks } from "@/lib/learn/packs";
import { cardData, outline } from "@/lib/learn/route-math";
import type { Viewer } from "@/lib/learn/viewer";

export const metadata = { title: "Home" };

export default function HomePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn">{(viewer) => <Home viewer={viewer} />}</Gate>
    </Suspense>
  );
}

async function Home({ viewer }: { viewer: Viewer }) {
  const locale = await getLocale();
  const t = translator(locale);
  const [{ routes, setup }, packs, firstPaint] = await Promise.all([
    loadCatalog(locale),
    loadPacks(locale),
    loadFirstPaint(viewer),
  ]);
  const first = viewer.name?.split(" ")[0];
  return (
    <Screen title={<Greeting name={first ?? null} />} search wide>
      {viewer.access.locks && viewer.access.trial === "active" && (
        <Link
          href="/learn/premium"
          className="bg-reward-soft text-reward-ink focus-visible:ring-ring/50 mt-4 flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold outline-none focus-visible:ring-[3px]"
        >
          {viewer.access.trialDaysLeft === 1
            ? t("Free trial: 1 day left. Everything is open.")
            : t("Free trial: {n} days left. Everything is open.", {
                n: viewer.access.trialDaysLeft ?? 0,
              })}
        </Link>
      )}
      <HomeDashboard
        routes={routes.map(outline)}
        cards={routes.map(cardData)}
        setup={setup && outline(setup)}
        packs={packs}
        first={firstPaint}
      />
      <MedalUnlock
        routes={routes.map(outline)}
        setup={setup && outline(setup)}
      />
      <p className="text-muted-foreground mt-10 text-center text-sm lg:hidden">
        <Link href="/privacy" className="underline underline-offset-4">
          {t("Privacy")}
        </Link>
      </p>
    </Screen>
  );
}
