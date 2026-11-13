import { Screen } from "@/components/app/screen";

export const metadata = { title: "Affiliate links" };

/**
 * How affiliate links work in the app. Every "(affiliate link)" label points
 * here, so the learner can always read it before they click.
 */
export default function AffiliateLinksPage() {
  return (
    <Screen title="Affiliate links">
      <div className="mt-4 space-y-4 text-base leading-relaxed">
        <p>
          Some links in our lessons are affiliate links. They are always marked{" "}
          <span className="font-semibold">(affiliate link)</span>.
        </p>
        <p>
          If you sign up or buy through one, the company may pay us a
          commission. It costs you nothing extra, and it helps keep the lessons
          free.
        </p>
        <p>
          We only link to tools the lessons actually use, and we tell you when
          there is a free option. You never have to use our link: going to the
          website yourself works just the same, and every reward in the app
          (like the packs in your toolkit) is for doing the step, whichever link
          you used.
        </p>
      </div>
    </Screen>
  );
}
