/**
 * Beta sign-up on the website (server-only, used by /api/beta). Someone
 * types their email on lanzo.io/learn and gets their personal invite link
 * by email. The link is never shown on the page, only emailed, so nobody
 * can open someone else's account by typing their address.
 */
import type { Payload } from "payload";
import { z } from "zod";

import { newInviteToken } from "@/cms/collections/testers";

export const betaInput = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  // A field people never see. Bots fill it in; real visitors leave it empty.
  website: z.string().max(200).optional(),
});

export function joinLink(token: string) {
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://lanzo.io").replace(
    /\/$/,
    "",
  );
  return `${site}/join/${token}`;
}

/**
 * The invite token to email: the existing account's for a known email
 * (sent again), or a new beta account's. Null for a switched-off account.
 */
export async function betaToken(
  payload: Payload,
  email: string,
): Promise<string | null> {
  const { docs } = await payload.find({
    collection: "testers",
    where: { email: { equals: email } },
    sort: "createdAt",
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const found = docs[0];
  if (found) return found.active === false ? null : (found.token ?? null);
  const tester = await payload.create({
    collection: "testers",
    data: {
      email,
      source: "web",
      active: true,
      plan: "free",
      token: newInviteToken(),
    },
    overrideAccess: true,
    depth: 0,
  });
  return tester.token ?? null;
}
