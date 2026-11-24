"use client";

import { PLANS, type PlanId } from "@/lib/billing/plans";

/**
 * The bridge to the iPhone app (Capacitor). On the web every function here
 * does nothing and says so, and none of the native code is downloaded: the
 * plugins load only inside the app.
 */

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
  getPlatform?: () => string;
};

/** Running inside the Lanzo iPhone app (not a browser)? */
export function isNativeApp() {
  if (typeof window === "undefined") return false;
  const cap = (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

const RC_KEY = process.env.NEXT_PUBLIC_REVENUECAT_IOS_KEY;

/** Can this screen sell through Apple right now? */
export function canBuyInApp() {
  return isNativeApp() && Boolean(RC_KEY);
}

// Capacitor plugins are proxies that throw on `.then`: never return one
// straight from an async function (it would be awaited). Wrap it instead.
async function purchases() {
  const { Purchases } = await import("@revenuecat/purchases-capacitor");
  return { P: Purchases };
}

let configuredFor: string | null = null;

/** Connects RevenueCat to this Lanzo account (same id on every device). */
async function ready(appUserId: string) {
  const { P } = await purchases();
  if (configuredFor === appUserId) return { P };
  const { isConfigured } = await P.isConfigured();
  if (!isConfigured)
    await P.configure({ apiKey: RC_KEY!, appUserID: appUserId });
  else await P.logIn({ appUserID: appUserId });
  configuredFor = appUserId;
  return { P };
}

export type StorePrice = { price: string; amount: number; currency: string };

/** Apple's real prices, in the learner's own currency. */
export async function storePrices(
  appUserId: string,
): Promise<Partial<Record<PlanId, StorePrice>>> {
  if (!canBuyInApp()) return {};
  try {
    const { P } = await ready(appUserId);
    const { products } = await P.getProducts({
      productIdentifiers: Object.values(PLANS).map((p) => p.productId),
    });
    const out: Partial<Record<PlanId, StorePrice>> = {};
    for (const plan of Object.values(PLANS)) {
      const p = products.find((x) => x.identifier === plan.productId);
      if (p)
        out[plan.id] = {
          price: p.priceString,
          amount: p.price,
          currency: p.currencyCode,
        };
    }
    return out;
  } catch {
    return {};
  }
}

export type BuyResult = "bought" | "cancelled" | "failed";

/** Opens Apple's payment sheet for one plan. */
export async function buy(appUserId: string, plan: PlanId): Promise<BuyResult> {
  try {
    const { P } = await ready(appUserId);
    const { products } = await P.getProducts({
      productIdentifiers: [PLANS[plan].productId],
    });
    if (!products[0]) return "failed";
    await P.purchaseStoreProduct({ product: products[0] });
    return "bought";
  } catch (e) {
    const err = e as { userCancelled?: boolean | null; code?: string };
    return err?.userCancelled || err?.code === "1" ? "cancelled" : "failed";
  }
}

/** "Restore purchases": finds an earlier Apple purchase for this Apple ID. */
export async function restore(appUserId: string) {
  try {
    const { P } = await ready(appUserId);
    await P.restorePurchases();
    return true;
  } catch {
    return false;
  }
}

/** Apple's own "Redeem code" sheet, for founding-member offer codes. */
export async function redeemCode(appUserId: string) {
  try {
    const { P } = await ready(appUserId);
    await P.presentCodeRedemptionSheet();
    return true;
  } catch {
    return false;
  }
}

/** The trial day of the "trial ends tomorrow" reminder (day 2 of 3). */
export function reminderDay(trialDays: number) {
  return Math.max(1, trialDays - 1);
}

/**
 * The promise on the paywall: a reminder the day before the trial ends.
 * A notification on the phone itself, so it works without our server.
 */
export async function scheduleTrialReminder(trialDays: number) {
  if (!isNativeApp() || trialDays < 2) return;
  try {
    const { LocalNotifications } =
      await import("@capacitor/local-notifications");
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== "granted") return;
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 7001,
          title: "Your Lanzo trial ends tomorrow",
          body: "Nothing to do if you're staying. To cancel, open Settings > Apple ID > Subscriptions.",
          schedule: {
            at: new Date(Date.now() + reminderDay(trialDays) * 86_400_000),
          },
        },
      ],
    });
  } catch {
    // A missing reminder must never break the purchase.
  }
}

export type SocialResult =
  { idToken: string; name: string | null } | "cancelled" | "failed";

// Wrapped for the same reason as purchases(): never return the plugin itself.
async function social() {
  const { SocialLogin } = await import("@capgo/capacitor-social-login");
  return { S: SocialLogin };
}

/**
 * Apple's or Google's own sign-in sheet, inside the iPhone app. Gives back
 * the token our server checks.
 */
export async function nativeSignIn(
  provider: "apple" | "google",
  google: { web: string | null; ios: string | null },
): Promise<SocialResult> {
  if (!isNativeApp()) return "failed";
  try {
    const { S } = await social();
    if (provider === "apple") {
      await S.initialize({ apple: {} });
      const res = await S.login({
        provider: "apple",
        options: { scopes: ["email", "name"] },
      });
      const r = res.result as {
        idToken?: string | null;
        profile?: { givenName?: string | null };
      };
      return r.idToken
        ? { idToken: r.idToken, name: r.profile?.givenName ?? null }
        : "failed";
    }
    if (!google.ios) return "failed";
    await S.initialize({
      google: {
        iOSClientId: google.ios,
        iOSServerClientId: google.web ?? undefined,
        mode: "online",
      },
    });
    const res = await S.login({
      provider: "google",
      options: { scopes: ["email", "profile"] },
    });
    const r = res.result as {
      idToken?: string | null;
      profile?: { givenName?: string | null };
    };
    return r.idToken
      ? { idToken: r.idToken, name: r.profile?.givenName ?? null }
      : "failed";
  } catch (e) {
    const msg = String((e as { message?: string })?.message ?? e);
    return /cancel/i.test(msg) ? "cancelled" : "failed";
  }
}
