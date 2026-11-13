import { Suspense } from "react";

import { AchievementsView } from "@/components/app/achievements-view";
import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { loadPacks } from "@/lib/learn/packs";
import { outline } from "@/lib/learn/route-math";

export const metadata = { title: "Rewards" };

export default function AchievementsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/achievements">
        {async () => {
          const [{ routes, setup }, packs] = await Promise.all([
            loadCatalog(),
            loadPacks(),
          ]);
          return (
            <Screen title="Rewards">
              <AchievementsView
                routes={routes.map(outline)}
                setup={setup && outline(setup)}
                packs={packs}
              />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
