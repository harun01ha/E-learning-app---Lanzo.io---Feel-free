import type { Metadata } from "next";
import { Suspense } from "react";

import { TabBar } from "@/components/app/tab-bar";

export const metadata: Metadata = {
  title: { default: "Learn", template: "%s | Learn" },
  robots: { index: false, follow: false },
};

/** The student app: every screen shares the same tab bar at the bottom. */
export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  return (
    <div className="flex flex-1 flex-col">
      {children}
      {/* The tab bar reads the URL, which is only known at request time. */}
      <Suspense fallback={null}>
        <TabBar />
      </Suspense>
    </div>
  );
}
