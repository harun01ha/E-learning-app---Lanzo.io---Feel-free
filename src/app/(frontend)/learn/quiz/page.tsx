import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { QuizFlow } from "@/components/app/quiz-flow";
import { getLocale } from "@/lib/i18n/server";
import { translator } from "@/lib/i18n/translate";
import { loadCatalog } from "@/lib/learn/catalog";
import { cardData, introData, outline } from "@/lib/learn/route-math";

export const metadata = { title: "Which business fits you?" };

export default function QuizPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/quiz">
        {async () => {
          const locale = await getLocale();
          const t = translator(locale);
          const { routes, setup } = await loadCatalog(locale);
          return (
            <main className="flex flex-1 flex-col">
              <QuizFlow
                cards={routes.map(cardData)}
                outlines={routes.map(outline)}
                intros={routes.map((r) => introData(r, t))}
                setup={setup && outline(setup)}
              />
            </main>
          );
        }}
      </Gate>
    </Suspense>
  );
}
