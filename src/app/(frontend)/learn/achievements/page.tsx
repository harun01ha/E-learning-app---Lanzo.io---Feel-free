import { Suspense } from "react";

import { AchievementsView } from "@/components/app/achievements-view";
import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { outline } from "@/lib/learn/route-math";

export const metadata = { title: "Achievements" };

export default function AchievementsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/achievements">
        {async () => {
          const { routes, setup } = await loadCatalog();
          return (
            <Screen title="Achievements">
              <AchievementsView
                routes={routes.map(outline)}
                setup={setup && outline(setup)}
              />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
