import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { MedalUnlock } from "@/components/app/medal-unlock";
import { ProgressView } from "@/components/app/progress-view";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { loadPacks } from "@/lib/learn/packs";
import { outline } from "@/lib/learn/route-math";

export const metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/progress">
        {async () => {
          const [{ routes, setup }, packs] = await Promise.all([
            loadCatalog(),
            loadPacks(),
          ]);
          return (
            <Screen title="Progress">
              <ProgressView
                routes={routes.map(outline)}
                setup={setup && outline(setup)}
                packs={packs}
              />
              <MedalUnlock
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
