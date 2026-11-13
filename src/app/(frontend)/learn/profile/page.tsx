import {
  ArrowRight,
  Handshake,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { InstallCard } from "@/components/app/install-card";
import { Screen } from "@/components/app/screen";
import { SettingsPanel } from "@/components/app/settings-panel";
import { TourButton } from "@/components/app/walkthrough";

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
                  {viewer.name ??
                    (viewer.kind === "team" ? "Team member" : "Tester")}
                </p>
                <p className="text-muted-foreground truncate text-sm">
                  {viewer.kind === "team"
                    ? `${viewer.email} · team account`
                    : "Beta tester"}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-2">
              <li>
                <TourButton />
              </li>
              {[
                {
                  href: "/learn/quiz",
                  Icon: Sparkles,
                  label: "Which business fits you? (quiz)",
                },
                {
                  href: "/learn/routes/start-here",
                  Icon: ShieldCheck,
                  label: "Setup lessons: money, time and rules",
                },
                {
                  href: "/learn/affiliate-links",
                  Icon: Handshake,
                  label: "How affiliate links work",
                },
                {
                  href: "/privacy",
                  Icon: Lock,
                  label: "Privacy: what we save",
                },
              ].map(({ href, Icon, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="focus-visible:ring-ring/50 bg-card flex min-h-12 items-center gap-3 rounded-2xl border px-4 py-2 outline-none focus-visible:ring-[3px]"
                  >
                    <Icon
                      className="text-primary-ink size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 font-medium">{label}</span>
                    <ArrowRight
                      className="text-muted-foreground size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <InstallCard always />
            <div className="mt-8">
              <SettingsPanel />
            </div>
            {viewer.kind === "tester" && (
              <form action="/api/sign-out" method="post" className="mt-6">
                <button
                  type="submit"
                  className="focus-visible:ring-ring/50 bg-card flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-2 font-medium outline-none focus-visible:ring-[3px]"
                >
                  <LogOut
                    className="text-muted-foreground size-5 shrink-0"
                    aria-hidden="true"
                  />
                  Sign out on this phone
                </button>
                <p className="text-muted-foreground mt-2 px-1 text-sm">
                  Your invite link signs you back in.
                </p>
              </form>
            )}
          </Screen>
        )}
      </Gate>
    </Suspense>
  );
}
