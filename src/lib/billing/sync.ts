// Server only.
import { cms } from "@/lib/learn/payload";

import { fetchMembership, rowUpdate } from "./revenuecat";

/** Asks RevenueCat about one member and saves the answer. True if saved. */
export async function syncMembership(testerId: string | number) {
  const membership = await fetchMembership(testerId);
  if (!membership) return false;
  const payload = await cms();
  const tester = await payload
    .findByID({
      collection: "testers",
      id: testerId,
      depth: 0,
      disableErrors: true,
    })
    .catch(() => null);
  if (!tester) return false;
  const update = rowUpdate(tester, membership);
  if (!update) return true;
  await payload.update({
    collection: "testers",
    id: tester.id,
    data: update,
    depth: 0,
    overrideAccess: true,
  });
  return true;
}
