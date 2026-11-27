// Server only: saves website (Paddle) memberships and counts founding spots.
import type { Payload } from "payload";

import { accessFlags } from "@/lib/learn/access";
import type { WebOffer } from "@/lib/learn/paywall";

import { FOUNDING } from "./plans";
import {
  fetchSubscription,
  membershipFromPaddle,
  memberIdOf,
  paddleConfig,
  paddleRowUpdate,
  type PaddleConfig,
  WEB_PRODUCT,
} from "./paddle";

/**
 * Asks Paddle about one subscription and saves the answer on the member it
 * belongs to. `expectedMember` (from a signed-in request) must match the
 * subscription's own member id, so nobody can claim someone else's payment.
 * Returns the member id it saved, or null.
 */
export async function syncPaddleSubscription(
  payload: Payload,
  config: PaddleConfig,
  subscriptionId: string,
  expectedMember?: string,
): Promise<string | null> {
  const sub = await fetchSubscription(config, subscriptionId);
  if (!sub) return null;
  let memberId = memberIdOf(sub);
  if (!memberId) {
    const { docs } = await payload.find({
      collection: "testers",
      where: { paddleSubscriptionId: { equals: sub.id } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    memberId = docs[0] ? String(docs[0].id) : null;
  }
  if (!memberId) return null;
  if (expectedMember && expectedMember !== memberId) return null;
  const tester = await payload
    .findByID({
      collection: "testers",
      id: memberId,
      depth: 0,
      disableErrors: true,
      overrideAccess: true,
    })
    .catch(() => null);
  if (!tester) return null;
  const update = paddleRowUpdate(
    tester,
    membershipFromPaddle(sub, config),
    sub,
  );
  if (update)
    await payload.update({
      collection: "testers",
      id: tester.id,
      data: update,
      depth: 0,
      overrideAccess: true,
    });
  return memberId;
}

/**
 * Founding spots taken: every free reservation from the pre-order page, plus
 * everyone who bought the founding plan on the website without one. A real
 * count, never invented. (Founding members who pay through Apple's offer
 * code are counted by their reservation.)
 */
export async function foundingTaken(payload: Payload) {
  const [reserved, paid] = await Promise.all([
    payload.find({
      collection: "preorders",
      where: { kind: { equals: "founding" } },
      pagination: false,
      depth: 0,
      select: { email: true },
      overrideAccess: true,
    }),
    payload.find({
      collection: "testers",
      where: { billingProduct: { equals: WEB_PRODUCT.founding } },
      pagination: false,
      depth: 0,
      select: { email: true },
      overrideAccess: true,
    }),
  ]);
  const emails = new Set(
    reserved.docs.map((d) => d.email?.toLowerCase()).filter(Boolean),
  );
  const extra = paid.docs.filter(
    (d) => !d.email || !emails.has(d.email.toLowerCase()),
  ).length;
  return reserved.docs.length + extra;
}

export async function foundingLeft(payload: Payload) {
  return Math.max(0, FOUNDING.seats - (await foundingTaken(payload)));
}

/** Did this email reserve a founding spot on the pre-order page? */
export async function reservedFounding(payload: Payload, email: string | null) {
  if (!email) return false;
  const { totalDocs } = await payload.count({
    collection: "preorders",
    where: {
      and: [
        { email: { equals: email.toLowerCase() } },
        { kind: { equals: "founding" } },
      ],
    },
    overrideAccess: true,
  });
  return totalDocs > 0;
}

/** Can this member pick the founding plan right now? */
export async function foundingOpenFor(payload: Payload, email: string | null) {
  if (await reservedFounding(payload, email)) return true;
  return (await foundingLeft(payload)) > 0;
}

/**
 * What the website paywall offers this member, or null when website payments
 * are off (PAYMENTS_LIVE not "on", or Paddle not set up yet).
 */
export async function webOffer(
  payload: Payload,
  env: Record<string, string | undefined>,
  email: string | null,
): Promise<WebOffer | null> {
  const config = paddleConfig(env);
  if (!config || !accessFlags(env).payments) return null;
  if (!config.prices.founding) return { founding: null };
  const [left, reserved] = await Promise.all([
    foundingLeft(payload).catch(() => 0),
    reservedFounding(payload, email).catch(() => false),
  ]);
  return { founding: { open: reserved || left > 0, left, reserved } };
}
