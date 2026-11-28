import { Suspense } from "react";

import { Tr } from "@/components/app/i18n";
import { LocaleBoundary } from "@/components/app/locale-boundary";
import { Screen } from "@/components/app/screen";

export const metadata = { title: "Affiliate links" };

/**
 * How affiliate links work in the app. Every "(affiliate link)" label points
 * here, so the learner can always read it before they click.
 */
export default function AffiliateLinksPage() {
  return (
    <Suspense fallback={null}>
      <LocaleBoundary>
        <Screen title={<Tr>Affiliate links</Tr>}>
          <div className="mt-4 space-y-4 text-base leading-relaxed">
            <p>
              <Tr>
                Some links in our lessons are affiliate links. They are always
                marked
              </Tr>{" "}
              <span className="font-semibold">
                <Tr>(affiliate link)</Tr>
              </span>
              .
            </p>
            <p>
              <Tr>
                If you sign up or buy through one, the company may pay us a
                commission. It costs you nothing extra, and it helps keep the
                lessons free.
              </Tr>
            </p>
            <p>
              <Tr>
                We only link to tools the lessons actually use, and we tell you
                when there is a free option. You never have to use our link:
                going to the website yourself works just the same, and every
                reward in the app (like the packs in your toolkit) is for doing
                the step, whichever link you used.
              </Tr>
            </p>
          </div>
        </Screen>
      </LocaleBoundary>
    </Suspense>
  );
}
