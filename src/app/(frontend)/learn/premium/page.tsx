import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Paywall } from "@/components/app/paywall";
import { findRoute, loadCatalog } from "@/lib/learn/catalog";
import { paywallData } from "@/lib/learn/paywall";
import { appUserId } from "@/lib/billing/revenuecat";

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
        const catalog = await loadCatalog();
        const route =
          typeof slug === "string" ? (findRoute(catalog, slug) ?? null) : null;
        const back = route ? `/learn/routes/${route.slug}` : "/learn/profile";
        return (
          <Paywall
            access={viewer.access}
            data={paywallData(catalog, route, process.env)}
            memberId={viewer.kind === "tester" ? appUserId(viewer.id) : null}
            backHref={back}
            nextHref={back}
          />
        );
      }}
    </Gate>
  );
}
