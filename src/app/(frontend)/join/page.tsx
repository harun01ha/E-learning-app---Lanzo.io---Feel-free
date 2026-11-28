import { Suspense } from "react";

import { PrivateBeta } from "@/components/app/gate";
import { LocaleBoundary } from "@/components/app/locale-boundary";

export const metadata = { title: "Invite link" };

// Where an invite link that no longer works lands.
export default function JoinPage() {
  return (
    <Suspense fallback={null}>
      <LocaleBoundary>
        <PrivateBeta expired />
      </LocaleBoundary>
    </Suspense>
  );
}
