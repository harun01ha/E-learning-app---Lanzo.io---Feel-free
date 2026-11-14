import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { InstallCard } from "@/components/app/install-card";
import { MedalUnlock } from "@/components/app/medal-unlock";
import { Greeting } from "@/components/app/greeting";
import { Screen } from "@/components/app/screen";
import { Walkthrough } from "@/components/app/walkthrough";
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
  const [{ routes, setup }, packs] = await Promise.all([
    loadCatalog(),
    loadPacks(),
  ]);
  const first = viewer.name?.split(" ")[0];
  return (
    <Screen title={<Greeting name={first ?? null} />} search wide>
      <Walkthrough auto />
      <HomeDashboard
        routes={routes.map(outline)}
        cards={routes.map(cardData)}
        setup={setup && outline(setup)}
        packs={packs}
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
