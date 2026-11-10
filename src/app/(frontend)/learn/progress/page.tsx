import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { ProgressOverview } from "@/components/app/progress-overview";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { outline } from "@/lib/learn/route-math";

export const metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/progress">
        {async () => {
          const { routes } = await loadCatalog();
          return (
            <Screen title="Your progress">
              <ProgressOverview routes={routes.map(outline)} />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
