import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Tr } from "@/components/app/i18n";
import { Screen } from "@/components/app/screen";
import { SettingsPanel } from "@/components/app/settings-panel";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/profile">
        {(viewer) => {
          const a = viewer.access;
          const until = a.renews ? new Date(a.renews).toISOString() : null;
          const plan = !a.locks ? null : a.trial === "active" ? (
            <Tr vars={{ n: a.trialDaysLeft ?? 0 }}>
              {a.trialDaysLeft === 1
                ? "Free trial · {n} day left"
                : "Free trial · {n} days left"}
            </Tr>
          ) : a.storeTrial ? (
            until ? (
              <Tr dates={{ date: until }}>
                {"Premium trial · first payment {date}"}
              </Tr>
            ) : (
              <Tr>Premium trial</Tr>
            )
          ) : a.cancelled ? (
            until ? (
              <Tr dates={{ date: until }}>{"Premium until {date}"}</Tr>
            ) : (
              <Tr>Premium</Tr>
            )
          ) : a.premium ? (
            <Tr>Premium</Tr>
          ) : (
            <Tr>Free</Tr>
          );
          const name =
            viewer.name ?? (viewer.kind === "team" ? "Team member" : "Builder");
          const shownName = viewer.name ? name : <Tr>{name}</Tr>;
          return (
            <Screen title={<Tr>Profile</Tr>}>
              <div className="mt-5 flex flex-col items-center text-center">
                <span
                  aria-hidden="true"
                  className="font-display flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-indigo-700 text-3xl font-bold text-white shadow-md"
                >
                  {name.trim().charAt(0).toUpperCase()}
                </span>
                <p className="font-display mt-3 text-xl font-bold">
                  {shownName}
                </p>
                <p className="text-muted-foreground text-sm">
                  {viewer.kind === "team" ? (
                    <Tr vars={{ email: viewer.email ?? "" }}>
                      {"{email} · team account"}
                    </Tr>
                  ) : a.premium && a.locks ? (
                    <Tr>Lanzo Premium member</Tr>
                  ) : (
                    <Tr>Lanzo member</Tr>
                  )}
                </p>
                <span className="bg-reward-soft text-reward-ink mt-2 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase">
                  {plan ?? <Tr>Free beta</Tr>}
                </span>
              </div>
              <SettingsPanel
                canSignOut={viewer.kind === "tester"}
                plan={plan}
                manageUrl={
                  a.billing === "apple"
                    ? "https://apps.apple.com/account/subscriptions"
                    : a.billing === "web"
                      ? "/api/billing/portal"
                      : null
                }
              />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
