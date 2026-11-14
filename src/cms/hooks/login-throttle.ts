import { APIError, type CollectionBeforeOperationHook } from "payload";

/**
 * Slows down password guessing from one place without letting a stranger
 * lock the real admin out.
 *
 * Payload locks an account after too many wrong passwords. On its own, that
 * means anyone who knows the admin email can keep the admin out. So each
 * internet address (IP) gets a few login and "forgot password" tries per 10
 * minutes; after that, only that address waits. The account itself locks
 * only after many more tries (see users.ts), which needs many addresses.
 *
 * The count lives in the server's memory: good enough to stop a single
 * guesser, and it resets when the server restarts.
 */
export const LOGIN_WINDOW_MS = 10 * 60 * 1000;
export const LOGIN_TRIES_PER_ADDRESS = 6;

const tries = new Map<string, number[]>();

/** The visitor's address as Vercel reports it, or "unknown". */
export function clientAddress(headers?: Headers | null) {
  const forwarded = headers?.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers?.get("x-real-ip") || "unknown";
}

/** Records one try; false when the address has used up its tries. */
export function allowTry(address: string, now = Date.now()) {
  const recent = (tries.get(address) ?? []).filter(
    (t) => now - t < LOGIN_WINDOW_MS,
  );
  if (recent.length >= LOGIN_TRIES_PER_ADDRESS) {
    tries.set(address, recent);
    return false;
  }
  recent.push(now);
  tries.set(address, recent);
  // Keep memory small: forget addresses with nothing recent.
  if (tries.size > 5000)
    for (const [key, times] of tries)
      if (times.every((t) => now - t >= LOGIN_WINDOW_MS)) tries.delete(key);
  return true;
}

export const resetLoginTries = () => tries.clear();

export const throttleLogins: CollectionBeforeOperationHook = ({
  args,
  operation,
  req,
}) => {
  if (operation !== "login" && operation !== "forgotPassword") return args;
  if (!allowTry(clientAddress(req.headers)))
    throw new APIError(
      "Too many tries from this network. Wait 10 minutes and try again.",
      429,
      null,
      true,
    );
  return args;
};
