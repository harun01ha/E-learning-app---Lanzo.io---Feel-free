import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { InstallCard } from "@/components/app/install-card";
import { MedalUnlock } from "@/components/app/medal-unlock";
import { Greeting } from "@/components/app/greeting";
import { Screen } from "@/components/app/screen";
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
  const [{ routes, setup }, packs, firstPaint] = await Promise.all([
    loadCatalog(),
    loadPacks(),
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
          Free trial: {viewer.access.trialDaysLeft}{" "}
          {viewer.access.trialDaysLeft === 1 ? "day" : "days"} left. Everything
          is open.
        </Link>
      )}
      <HomeDashboard
        routes={routes.map(outline)}
        cards={routes.map(cardData)}
        setup={setup && outline(setup)}
        packs={packs}
        first={firstPaint}
      />
      <InstallCard />
      <MedalUnlock
        routes={routes.map(outline)}
        setup={setup && outline(setup)}
      />
      <p className="text-muted-foreground mt-10 text-center text-sm lg:hidden">
        Private beta ·{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy
        </Link>
      </p>
    </Screen>
  );
}
