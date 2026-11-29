import { cookies, headers } from "next/headers";
import { connection } from "next/server";

import { isSaved } from "@/lib/auth/account";

import { type Access, accessFlags, accessFor } from "./access";
import { cms } from "./payload";
import { linkFingerprint, readSession, TESTER_COOKIE } from "./tester-session";

export type Viewer = {
  /** The account's id, unique within its kind. */
  id: string;
  name: string | null;
  email: string | null;
  /** "team" = logged in to the content admin; "tester" = invited friend. */
  kind: "team" | "tester";
  /** What this account can open (free, trial or premium). */
  access: Access;
  /**
   * Saved with Apple, Google or email (or invited by the team), so it can be
   * found again on another phone. A one-tap "Get started" account is not.
   */
  saved: boolean;
};

/**
 * Who is looking at the student app. During the friends beta only two kinds
 * of people get in: the team (logged in to the content admin) and testers
 * who opened their personal invite link.
 */
export async function getViewer(): Promise<Viewer | null> {
  // Login checks compare times, so they only ever run at request time.
  await connection();
  const payload = await cms();
  const { user } = await payload.auth({ headers: await headers() });
  if (user)
    return {
      id: String(user.id),
      name: user.name ?? null,
      email: user.email,
      kind: "team",
      access: accessFor({ kind: "team" }, accessFlags(process.env)),
      saved: true,
    };

  const session = readSession((await cookies()).get(TESTER_COOKIE)?.value);
  if (!session) return null;
  const tester = await payload
    .findByID({
      collection: "testers",
      id: session.testerId,
      depth: 0,
      disableErrors: true,
    })
    .catch(() => null);
  if (
    !tester?.active ||
    !tester.token ||
    linkFingerprint(tester.token) !== session.fingerprint
  )
    return null;
  return {
    id: String(tester.id),
    name: tester.name ?? null,
    email: tester.email ?? null,
    kind: "tester",
    saved: isSaved(tester),
    access: accessFor(
      {
        kind: "tester",
        plan: tester.plan,
        trialStartedAt: tester.trialStartedAt,
        premiumUntil: tester.premiumUntil,
        billingSource: tester.billingSource,
        billingStatus: tester.billingStatus,
        billingProduct: tester.billingProduct,
      },
      accessFlags(process.env),
    ),
  };
}
