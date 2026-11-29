/**
 * The team's own accounts (Harun's test accounts and the support address).
 * Their visits, sign-ins and payments are left out of the admin numbers, and
 * a browser signed in to one of them stops being counted in visitor stats.
 */
export const STAFF_EMAILS = [
  "harun01ha@gmail.com",
  "harunhha01@gmail.com",
  "lanzo.io.app@gmail.com",
];

/**
 * Live Paddle payments made by the team to test checkout. Listed by id as
 * well, in case one was paid with an address not listed above.
 */
export const TEST_TRANSACTIONS = ["txn_01m8jxahdp2seh4kkv23f28157"];

export function isStaffEmail(email: string | null | undefined) {
  if (!email) return false;
  return STAFF_EMAILS.includes(email.trim().toLowerCase());
}
