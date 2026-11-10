import { UserRound } from "lucide-react";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { Screen } from "@/components/app/screen";
import { SettingsPanel } from "@/components/app/settings-panel";

export const metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn/profile">
        {(viewer) => (
          <Screen title="Profile and settings">
            <div className="bg-card mt-5 flex items-center gap-3 rounded-3xl border p-4">
              <span className="bg-primary-soft text-primary-ink flex size-12 shrink-0 items-center justify-center rounded-full">
                <UserRound className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold">
                  {viewer.name ?? "Team member"}
                </p>
                <p className="text-muted-foreground truncate text-sm">
                  {viewer.email} · team account
                </p>
              </div>
            </div>
            <div className="mt-8">
              <SettingsPanel />
            </div>
          </Screen>
        )}
      </Gate>
    </Suspense>
  );
}
