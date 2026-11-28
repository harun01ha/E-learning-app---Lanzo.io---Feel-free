import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { MedalUnlock } from "@/components/app/medal-unlock";
import { ProgressView } from "@/components/app/progress-view";
import { Screen } from "@/components/app/screen";
import { getLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import { loadCatalog } from "@/lib/learn/catalog";
import { loadPacks } from "@/lib/learn/packs";
import { outline } from "@/lib/learn/route-math";

export const metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/progress">
        {async () => {
          const locale = await getLocale();
          const t = translator(locale);
          const [{ routes, setup }, packs] = await Promise.all([
            loadCatalog(locale),
            loadPacks(locale),
          ]);
          return (
            <Screen title={t("Progress")}>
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
