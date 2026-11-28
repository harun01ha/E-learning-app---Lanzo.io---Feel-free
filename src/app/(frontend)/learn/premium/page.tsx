import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Paywall } from "@/components/app/paywall";
import { getLocale } from "@/lib/i18n/server";
import { findRoute, loadCatalog } from "@/lib/learn/catalog";
import { paywallData } from "@/lib/learn/paywall";
import { SaveAccount } from "@/components/app/save-account";
import { accountRequired, signInMethods } from "@/lib/auth/methods";
import { appUserId } from "@/lib/billing/revenuecat";
import { webOffer } from "@/lib/billing/web";
import { cms } from "@/lib/learn/payload";

export const metadata = { title: "Premium" };

type Search = PageProps<"/learn/premium">["searchParams"];

export default function PremiumPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Premium searchParams={searchParams} />
    </Suspense>
  );
}

async function Premium({ searchParams }: { searchParams: Search }) {
  const { route: slug } = await searchParams;
  return (
    <Gate next="/learn/premium">
      {async (viewer) => {
        const catalog = await loadCatalog(await getLocale());
        const route =
          typeof slug === "string" ? (findRoute(catalog, slug) ?? null) : null;
        const back = route ? `/learn/routes/${route.slug}` : "/learn/profile";
        const web =
          viewer.kind === "tester"
            ? await webOffer(await cms(), process.env, viewer.email)
            : null;
        // Paying on the website needs a saved account (with an email), so
        // Premium is never lost with the browser.
        if (
          web &&
          !viewer.saved &&
          !viewer.access.premium &&
          accountRequired(process.env)
        )
          return (
            <SaveAccount
              methods={signInMethods(process.env)}
              next={`/learn/premium${route ? `?route=${route.slug}` : ""}`}
              backHref={back}
            />
          );
        return (
          <Paywall
            access={viewer.access}
            data={paywallData(catalog, route, process.env)}
            memberId={viewer.kind === "tester" ? appUserId(viewer.id) : null}
            backHref={back}
            nextHref={back}
            web={web}
            saved={viewer.saved || !accountRequired(process.env)}
          />
        );
      }}
    </Gate>
  );
}
