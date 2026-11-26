// Server only.
import { after } from "next/server";

import { newInviteToken } from "@/cms/collections/testers";
import { sendQuietly, welcomeEmail } from "@/lib/emails";
import { cms } from "@/lib/learn/payload";
import type { Tester } from "@/payload-types";

import type { Identity } from "./identity";

type Row = Pick<
  Tester,
  "id" | "active" | "email" | "appleId" | "googleId" | "name"
>;

export type Plan =
  | { kind: "use"; id: Row["id"] }
  | { kind: "attach"; id: Row["id"] }
  | { kind: "create" }
  | { kind: "locked" };

/**
 * What saving an account does:
 * - the Apple/Google/email account is already known: sign in to that Lanzo
 *   account (on a new phone, or after reinstalling);
 * - it's new and this phone already has a Lanzo account: save it onto that
 *   account, so the quiz and progress so far are kept;
 * - neither: a brand-new account.
 */
export function planSignIn(found: Row | null, current: Row | null): Plan {
  if (found)
    return found.active === false
      ? { kind: "locked" }
      : found.id === current?.id
        ? { kind: "attach", id: found.id }
        : { kind: "use", id: found.id };
  if (current) return { kind: "attach", id: current.id };
  return { kind: "create" };
}

/** The fields to write onto the account for this sign-in. */
export function identityFields(
  id: Identity,
  row: Row | null,
  now = new Date(),
) {
  return {
    ...(id.method === "apple" && id.sub && !row?.appleId
      ? { appleId: id.sub }
      : {}),
    ...(id.method === "google" && id.sub && !row?.googleId
      ? { googleId: id.sub }
      : {}),
    ...(id.email && !row?.email ? { email: id.email } : {}),
    ...(id.name && !row?.name ? { name: id.name } : {}),
    lastSignIn: now.toISOString(),
  };
}

async function findFor(id: Identity) {
  const payload = await cms();
  const one = async (where: Record<string, { equals: string }>) =>
    (
      await payload.find({
        collection: "testers",
        where,
        limit: 1,
        depth: 0,
        overrideAccess: true,
        sort: "createdAt",
      })
    ).docs[0] ?? null;
  if (id.method === "apple" && id.sub) {
    const byApple = await one({ appleId: { equals: id.sub } });
    if (byApple) return byApple;
  }
  if (id.method === "google" && id.sub) {
    const byGoogle = await one({ googleId: { equals: id.sub } });
    if (byGoogle) return byGoogle;
  }
  // Only a saved account counts for an email match: an address typed into
  // the admin for an unsaved guest must not hand that guest to a stranger.
  if (id.email) {
    const payloadDocs = await payload.find({
      collection: "testers",
      where: { email: { equals: id.email } },
      limit: 5,
      depth: 0,
      overrideAccess: true,
      sort: "createdAt",
    });
    return (
      payloadDocs.docs.find((d) => d.accountSavedAt || d.source === "invite") ??
      null
    );
  }
  return null;
}

/**
 * Signs in with a checked identity. Returns the account to sign this phone
 * in to, or an error the screen can explain.
 */
export async function signInWith(
  id: Identity,
  current: Tester | null,
  canCreate: boolean,
): Promise<{ tester: Tester } | { error: "locked" | "no-account" }> {
  const payload = await cms();
  const found = await findFor(id);
  const plan = planSignIn(found, current);
  if (plan.kind === "locked") return { error: "locked" };
  const now = new Date();
  if (plan.kind === "create") {
    if (!canCreate) return { error: "no-account" };
    const tester = await payload.create({
      collection: "testers",
      data: {
        source: "app",
        active: true,
        plan: "free",
        token: newInviteToken(),
        accountSavedAt: now.toISOString(),
        signedUpWith: id.method,
        ...identityFields(id, null, now),
      },
      overrideAccess: true,
      depth: 0,
    });
    welcome(tester);
    return { tester };
  }
  const row = plan.kind === "attach" ? current! : found!;
  const tester = await payload.update({
    collection: "testers",
    id: plan.id,
    data: {
      ...identityFields(id, row, now),
      ...(row.accountSavedAt
        ? {}
        : { accountSavedAt: now.toISOString(), signedUpWith: id.method }),
    },
    overrideAccess: true,
    depth: 0,
  });
  // The first time this account is saved is when the person registered.
  if (!row.accountSavedAt) welcome(tester);
  return { tester };
}

/** The welcome email, sent after the sign-in answer so nobody waits. */
function welcome(tester: Tester) {
  const to = tester.email;
  if (!to) return;
  after(async () => sendQuietly(await cms(), to, welcomeEmail(tester.name)));
}

/** Is this account saved (can it be found again on another phone)? */
export function isSaved(t: Pick<Tester, "accountSavedAt" | "source">) {
  return Boolean(t.accountSavedAt) || t.source === "invite";
}
