/**
 * The pre-order page's sign-ups (server-only logic, used by /api/preorder).
 *
 * Two ways to join: the free early-access list, or a founding spot that
 * holds $49.99/year for when the app opens. No money changes hands here.
 */
import type { Payload } from "payload";
import { z } from "zod";

import { FOUNDING_SPOTS } from "@/components/preorder/offer";

export { FOUNDING_SPOTS };

export const preorderInput = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  kind: z.enum(["list", "founding"]),
  source: z
    .string()
    .trim()
    .max(40)
    .regex(/^[\w.-]*$/)
    .optional()
    .catch(undefined),
  // A field people never see. Bots fill it in; real visitors leave it empty.
  website: z.string().max(200).optional(),
});

export type PreorderInput = z.infer<typeof preorderInput>;

export type PreorderResult =
  | { kind: "list"; spotsLeft: number }
  | { kind: "founding"; spot: number; spotsLeft: number }
  // Asked for a founding spot after all 100 were gone: put on the list.
  | { kind: "full"; spotsLeft: 0 };

async function foundingTaken(payload: Payload) {
  const { totalDocs } = await payload.count({
    collection: "preorders",
    where: { kind: { equals: "founding" } },
    overrideAccess: true,
  });
  return totalDocs;
}

export async function spotsLeft(payload: Payload) {
  return Math.max(0, FOUNDING_SPOTS - (await foundingTaken(payload)));
}

/** The next free founding number, or null when all are gone. */
async function nextSpot(payload: Payload) {
  const { docs } = await payload.find({
    collection: "preorders",
    where: { foundingSpot: { exists: true } },
    sort: "-foundingSpot",
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const taken = await foundingTaken(payload);
  if (taken >= FOUNDING_SPOTS) return null;
  return (docs[0]?.foundingSpot ?? 0) + 1;
}

/**
 * Adds the person, or updates them if the email is already there. Signing up
 * twice is harmless: the same founding spot comes back, and someone on the
 * free list can still move up to a founding spot while spots are left.
 */
export async function savePreorder(
  payload: Payload,
  input: PreorderInput,
  country: string | null,
  /** Called once when this is a new sign-up or a newly reserved spot. */
  onNew?: (result: PreorderResult) => void,
): Promise<PreorderResult> {
  const { docs } = await payload.find({
    collection: "preorders",
    where: { email: { equals: input.email } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const existing = docs[0];

  if (existing?.kind === "founding" && existing.foundingSpot)
    return {
      kind: "founding",
      spot: existing.foundingSpot,
      spotsLeft: await spotsLeft(payload),
    };

  if (input.kind === "list") {
    if (!existing)
      await payload.create({
        collection: "preorders",
        data: {
          email: input.email,
          kind: "list",
          source: input.source,
          country: country ?? undefined,
        },
        overrideAccess: true,
      });
    const result: PreorderResult = {
      kind: "list",
      spotsLeft: await spotsLeft(payload),
    };
    if (!existing) onNew?.(result);
    return result;
  }

  // A founding spot. Two people can press at the same moment; the database
  // refuses a duplicate spot number, so the second one simply tries again.
  for (let attempt = 0; attempt < 4; attempt++) {
    const spot = await nextSpot(payload);
    if (spot === null) {
      if (!existing)
        await payload.create({
          collection: "preorders",
          data: {
            email: input.email,
            kind: "list",
            source: input.source,
            country: country ?? undefined,
          },
          overrideAccess: true,
        });
      if (!existing) onNew?.({ kind: "full", spotsLeft: 0 });
      return { kind: "full", spotsLeft: 0 };
    }
    try {
      if (existing)
        await payload.update({
          collection: "preorders",
          id: existing.id,
          data: { kind: "founding", foundingSpot: spot },
          overrideAccess: true,
        });
      else
        await payload.create({
          collection: "preorders",
          data: {
            email: input.email,
            kind: "founding",
            foundingSpot: spot,
            source: input.source,
            country: country ?? undefined,
          },
          overrideAccess: true,
        });
      const result: PreorderResult = {
        kind: "founding",
        spot,
        spotsLeft: await spotsLeft(payload),
      };
      onNew?.(result);
      return result;
    } catch (error) {
      if (attempt === 3) throw error;
    }
  }
  throw new Error("unreachable");
}
