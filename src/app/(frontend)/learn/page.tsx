import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { Greeting } from "@/components/app/greeting";
import { Screen } from "@/components/app/screen";
import { Walkthrough } from "@/components/app/walkthrough";
import { loadCatalog } from "@/lib/learn/catalog";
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
  const { routes, setup } = await loadCatalog();
  const first = viewer.name?.split(" ")[0];
  return (
    <Screen title={<Greeting name={first ?? null} />} search wide>
      <Walkthrough auto />
      <HomeDashboard
        routes={routes.map(outline)}
        cards={routes.map(cardData)}
        setup={setup && outline(setup)}
      />
      <p className="text-muted-foreground mt-10 text-center text-sm lg:hidden">
        Private beta · your progress is saved on this device for now.
      </p>
    </Screen>
  );
}
