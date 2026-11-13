import { cookies, headers } from "next/headers";
import { connection } from "next/server";

import { cms } from "./payload";
import { linkFingerprint, readSession, TESTER_COOKIE } from "./tester-session";

export type Viewer = {
  /** The account's id, unique within its kind. */
  id: string;
  name: string | null;
  email: string | null;
  /** "team" = logged in to the content admin; "tester" = invited friend. */
  kind: "team" | "tester";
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
    name: tester.name,
    email: tester.email ?? null,
    kind: "tester",
  };
}
