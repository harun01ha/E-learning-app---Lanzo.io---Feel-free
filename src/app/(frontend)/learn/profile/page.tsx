import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { InstallCard } from "@/components/app/install-card";
import { Screen } from "@/components/app/screen";
import { SettingsPanel } from "@/components/app/settings-panel";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/profile">
        {(viewer) => {
          const a = viewer.access;
          const plan = !a.locks
            ? null
            : a.trial === "active"
              ? `Free trial · ${a.trialDaysLeft} ${a.trialDaysLeft === 1 ? "day" : "days"} left`
              : a.premium
                ? "Premium"
                : "Free";
          const name =
            viewer.name ?? (viewer.kind === "team" ? "Team member" : "Tester");
          return (
            <Screen title="Profile">
              <div className="mt-5 flex flex-col items-center text-center">
                <span
                  aria-hidden="true"
                  className="font-display flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-indigo-700 text-3xl font-bold text-white shadow-md"
                >
                  {name.trim().charAt(0).toUpperCase()}
                </span>
                <p className="font-display mt-3 text-xl font-bold">{name}</p>
                <p className="text-muted-foreground text-sm">
                  {viewer.kind === "team"
                    ? `${viewer.email} · team account`
                    : "Beta tester"}
                </p>
                <span className="bg-reward-soft text-reward-ink mt-2 rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase">
                  {plan ?? "Free beta"}
                </span>
              </div>
              <SettingsPanel
                canSignOut={viewer.kind === "tester"}
                plan={plan}
                install={<InstallCard always />}
              />
            </Screen>
          );
        }}
      </Gate>
    </Suspense>
  );
}
