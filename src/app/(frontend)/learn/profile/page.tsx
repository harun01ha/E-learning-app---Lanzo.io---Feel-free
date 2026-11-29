import { Suspense } from "react";

import { BillingSection } from "@/components/app/billing-section";
import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { SettingsPanel } from "@/components/app/settings-panel";
import { legalInfo } from "@/lib/legal";
import { billingSummary } from "@/lib/learn/billing-summary";

export const metadata = { title: "Profile" };

type Search = PageProps<"/learn/profile">["searchParams"];

export default function ProfilePage({
  searchParams,
}: {
  searchParams: Search;
}) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Profile searchParams={searchParams} />
    </Suspense>
  );
}

async function Profile({ searchParams }: { searchParams: Search }) {
  const { billing } = await searchParams;
  return (
    <Gate next="/learn/profile">
      {(viewer) => {
        const a = viewer.access;
        const until = a.renews
          ? new Date(a.renews).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          : null;
        const plan = !a.locks
          ? null
          : a.trial === "active"
            ? `Free trial · ${a.trialDaysLeft} ${a.trialDaysLeft === 1 ? "day" : "days"} left`
            : a.storeTrial
              ? `Premium trial${until ? ` · first payment ${until}` : ""}`
              : a.cancelled
                ? `Premium until ${until}`
                : a.premium
                  ? "Premium"
                  : "Free";
        const name =
          viewer.name ?? (viewer.kind === "team" ? "Team member" : "Builder");
        return (
          <Screen title="Profile" wide>
            <SettingsPanel
              canSignOut={viewer.kind === "tester"}
              profile={
                <div className="lg:bg-card mt-5 flex flex-col items-center text-center lg:mt-0 lg:flex-row lg:gap-5 lg:rounded-xl lg:border lg:p-6 lg:text-left lg:shadow-xs">
                  <span
                    aria-hidden="true"
                    className="font-display flex size-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-indigo-700 text-3xl font-bold text-white shadow-md lg:size-16 lg:text-2xl"
                  >
                    {name.trim().charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 lg:flex-1">
                    <p className="font-display mt-3 text-xl font-bold lg:mt-0">
                      {name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {viewer.kind === "team"
                        ? `${viewer.email} · team account`
                        : a.premium && a.locks
                          ? "Lanzo Premium member"
                          : "Lanzo member"}
                      {viewer.kind === "tester" && viewer.email && (
                        <span className="hidden lg:inline">
                          {" "}
                          · {viewer.email}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="bg-reward-soft text-reward-ink mt-2 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase lg:mt-0">
                    {plan ?? "Free beta"}
                  </span>
                </div>
              }
              billing={
                <BillingSection
                  summary={billingSummary(a, viewer.kind)}
                  unavailable={billing === "unavailable"}
                  supportEmail={legalInfo(process.env).email}
                />
              }
            />
          </Screen>
        );
      }}
    </Gate>
  );
}
