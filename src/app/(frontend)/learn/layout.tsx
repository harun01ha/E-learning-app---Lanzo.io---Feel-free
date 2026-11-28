import type { Metadata } from "next";
import { Suspense } from "react";

import { LocaleBoundary } from "@/components/app/locale-boundary";
import { NativeShell } from "@/components/app/native-shell";
import { OfflineSupport } from "@/components/app/offline-support";
import { ProgressSync } from "@/components/app/progress-sync";
import { TabBar } from "@/components/app/tab-bar";

export const metadata: Metadata = {
  title: { default: "Learn", template: "%s | Learn" },
  robots: { index: false, follow: false },
};

/**
 * The student app: every screen shares the same tab bar at the bottom on a
 * phone, or the same menu on the left on a laptop. The page moves right only
 * while that menu is there (lessons and the quiz hide it).
 */
export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  return (
    <div className="learn-shell flex flex-1 flex-col lg:[&:has(>[data-sidebar])]:pl-64">
      {children}
      <ProgressSync />
      <OfflineSupport />
      <NativeShell />
      {/* The tab bar reads the URL, which is only known at request time. */}
      <Suspense fallback={null}>
        <LocaleBoundary>
          <TabBar />
        </LocaleBoundary>
      </Suspense>
    </div>
  );
}
