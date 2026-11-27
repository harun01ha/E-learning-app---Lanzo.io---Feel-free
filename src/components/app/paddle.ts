"use client";

/**
 * Paddle's checkout window on the website. Paddle.js is loaded from Paddle
 * only when someone taps to pay, and it takes the card itself: card details
 * never touch Lanzo's servers.
 */
type PaddleEvent = { name?: string; data?: { transaction_id?: string } };

type PaddleJs = {
  Environment: { set: (env: string) => void };
  Initialize: (opts: {
    token: string;
    pwCustomer?: { id: string };
    eventCallback?: (e: PaddleEvent) => void;
  }) => void;
  Checkout: {
    open: (opts: {
      items: { priceId: string; quantity: number }[];
      customer?: { email: string };
      customData?: Record<string, string>;
      settings?: Record<string, unknown>;
    }) => void;
    close: () => void;
  };
};

declare global {
  interface Window {
    Paddle?: PaddleJs;
  }
}

const SCRIPT = "https://cdn.paddle.com/paddle/v2/paddle.js";
let loading: Promise<PaddleJs> | null = null;
let listener: ((e: PaddleEvent) => void) | null = null;

export function loadPaddle(): Promise<PaddleJs> {
  if (window.Paddle) return Promise.resolve(window.Paddle);
  loading ??= new Promise<PaddleJs>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () =>
      window.Paddle ? resolve(window.Paddle) : reject(new Error("paddle"));
    s.onerror = () => {
      loading = null;
      reject(new Error("paddle"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

let initialised = false;

/** Loads Paddle.js once and sends its events to the latest listener. */
export async function initPaddle(
  token: string,
  environment: "sandbox" | "production",
  onEvent?: (e: PaddleEvent) => void,
  /** The member's Paddle customer id (ctm_…), for Paddle Retain. */
  customerId?: string | null,
) {
  const paddle = await loadPaddle();
  listener = onEvent ?? null;
  if (!initialised) {
    if (environment === "sandbox") paddle.Environment.set("sandbox");
    paddle.Initialize({
      token,
      eventCallback: (e) => listener?.(e),
      ...(customerId ? { pwCustomer: { id: customerId } } : {}),
    });
    initialised = true;
  }
  return paddle;
}

export type CheckoutResult =
  | { kind: "paid"; transactionId: string }
  | { kind: "closed" }
  | { kind: "error"; reason: string };

/**
 * Asks our server for the checkout details, then opens Paddle's window.
 * Resolves when the payment is done or the window is closed.
 */
export async function webCheckout(
  plan: "yearly" | "monthly" | "founding",
): Promise<CheckoutResult> {
  const r = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ plan }),
  }).catch(() => null);
  const body = (await r?.json().catch(() => null)) as {
    error?: string;
    environment?: "sandbox" | "production";
    clientToken?: string;
    priceId?: string;
    email?: string | null;
    customData?: Record<string, string>;
    paddleCustomerId?: string | null;
  } | null;
  if (!r?.ok || !body?.clientToken || !body.priceId)
    return { kind: "error", reason: body?.error ?? "failed" };

  return new Promise<CheckoutResult>((resolve) => {
    let paid: string | null = null;
    initPaddle(
      body.clientToken!,
      body.environment ?? "sandbox",
      (e) => {
        if (e.name === "checkout.completed") {
          paid = e.data?.transaction_id ?? "unknown";
          // Paddle shows its own "thank you" for a moment, then we take over.
          window.setTimeout(() => {
            window.Paddle?.Checkout.close();
            resolve({ kind: "paid", transactionId: paid! });
          }, 1500);
        }
        if (e.name === "checkout.closed")
          resolve(
            paid ? { kind: "paid", transactionId: paid } : { kind: "closed" },
          );
      },
      body.paddleCustomerId,
    )
      .then((paddle) =>
        paddle.Checkout.open({
          items: [{ priceId: body.priceId!, quantity: 1 }],
          customer: body.email ? { email: body.email } : undefined,
          customData: body.customData,
          settings: {
            displayMode: "overlay",
            locale: "en",
            allowLogout: false,
            theme: document.documentElement.classList.contains("dark")
              ? "dark"
              : "light",
          },
        }),
      )
      .catch(() => resolve({ kind: "error", reason: "paddle" }));
  });
}
