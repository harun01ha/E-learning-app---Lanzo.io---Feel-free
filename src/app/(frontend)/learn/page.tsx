import { Suspense } from "react";

import { Gate, ScreenSkeleton } from "@/components/app/gate";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { Screen } from "@/components/app/screen";
import { loadCatalog } from "@/lib/learn/catalog";
import { outline } from "@/lib/learn/route-math";
import type { Viewer } from "@/lib/learn/viewer";

export const metadata = { title: "Home" };

export default function HomePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <Gate next="/learn">{(viewer) => <Home viewer={viewer} />}</Gate>
    </Suspense>
  );
}

async function Home({ viewer }: { viewer: Viewer }) {
  const { routes } = await loadCatalog();
  const first = viewer.name?.split(" ")[0];
  return (
    <Screen
      eyebrow={first ? `Hi ${first},` : "Hi,"}
      title="Let's keep building"
      search
    >
      <HomeDashboard routes={routes.map(outline)} />
      <p className="text-muted-foreground mt-10 text-center text-sm">
        Private beta · your progress is saved on this device for now.
      </p>
    </Screen>
  );
}
