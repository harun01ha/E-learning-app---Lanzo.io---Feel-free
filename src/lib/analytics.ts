/**
 * Product analytics (PostHog), browser only.
 *
 * PostHog is downloaded after the page has loaded, so it never slows down
 * the first screen. Events sent before it is ready wait in a short queue.
 * Nothing identifies the learner: no cookies, no names, no account ids.
 */
import type { PostHog } from "posthog-js";

export type EventProps = Record<string, string | number | boolean | null>;

/** The steps of the learner's journey we count, in plain names. */
export type AnalyticsEvent =
  | "quiz_started"
  | "quiz_finished"
  | "home_quiz_result"
  | "route_chosen"
  | "heard_from"
  | "lesson_started"
  | "lesson_finished"
  | "action_confirmed"
  | "check_answered"
  | "todo_added"
  | "start_over"
  | "plan_committed"
  | "paywall_viewed"
  | "trial_started"
  | "upgrade_tapped"
  | "start_free_tapped"
  | "plan_selected"
  | "purchase_done"
  | "purchase_cancelled"
  | "purchase_failed"
  | "restore_tapped"
  | "paywall_closed"
  | "preorder_joined"
  | "account_prompt_viewed"
  | "account_saved";

const MAX_QUEUE = 50;
const OFF_KEY = "lanzo:no-analytics";
let client: PostHog | null = null;
let off = false;
const queue: [AnalyticsEvent, EventProps | undefined][] = [];

/** Counts one step. Never throws: analytics must not break the app. */
export function track(event: AnalyticsEvent, props?: EventProps) {
  try {
    if (off) return;
    if (client) client.capture(event, props);
    else if (queue.length < MAX_QUEUE) queue.push([event, props]);
  } catch {
    // Ignore.
  }
}

/** Loads PostHog once the browser is idle, then sends anything queued. */
export function startAnalytics(token: string | undefined, host: string) {
  if (!token || typeof window === "undefined") return;
  if (trackingSwitchedOff()) {
    off = true;
    queue.length = 0;
    return;
  }
  const load = async () => {
    try {
      const { default: posthog } = await import("posthog-js");
      posthog.init(token, {
        api_host: host,
        defaults: "2026-08-30",
        // Page views on every client-side navigation.
        capture_pageview: "history_change",
        // No cookies or local storage until we add a consent banner.
        persistence: "memory",
        // A fresh anonymous id per visit, given up front (PostHog warns
        // otherwise). Nothing links visits together, as the privacy page says.
        bootstrap: { distinctID: crypto.randomUUID() },
        person_profiles: "identified_only",
        disable_session_recording: true,
      });
      client = posthog;
      for (const [event, props] of queue.splice(0))
        posthog.capture(event, props);
    } catch {
      // Analytics must never break the page.
    }
  };
  const later = () =>
    "requestIdleCallback" in window
      ? window.requestIdleCallback(() => void load(), { timeout: 4000 })
      : setTimeout(() => void load(), 1500);
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
}

/**
 * The team's own devices: opening any page with ?notrack stops this browser
 * from being counted (kept in this browser only), and ?track turns counting
 * back on. Returns true when counting is off.
 */
export function trackingSwitchedOff(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has("notrack")) {
      localStorage.setItem(OFF_KEY, "1");
      notice("This browser is no longer counted in Lanzo's visitor stats.");
    } else if (params.has("track")) {
      localStorage.removeItem(OFF_KEY);
      notice("This browser is counted in Lanzo's visitor stats again.");
    }
    return localStorage.getItem(OFF_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Quietly stops counting this browser, as if it had opened ?notrack. Used
 * when the team opens the admin or signs in with one of their own accounts,
 * so their visits never show up as visitors.
 */
export function stopCountingThisBrowser() {
  try {
    if (localStorage.getItem(OFF_KEY) === "1") return;
    localStorage.setItem(OFF_KEY, "1");
  } catch {
    // Storage blocked: still stop for this visit.
  }
  off = true;
  queue.length = 0;
  try {
    client?.opt_out_capturing();
  } catch {
    // Ignore.
  }
}

/** A small message at the bottom of the screen that goes away by itself. */
function notice(text: string) {
  const show = () => {
    const el = document.createElement("div");
    el.textContent = text;
    el.setAttribute("role", "status");
    el.style.cssText =
      "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:calc(100% - 32px);padding:10px 16px;border-radius:999px;background:#16181a;color:#fff;font:600 14px/1.3 system-ui,sans-serif;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.25)";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  };
  if (document.body) show();
  else window.addEventListener("DOMContentLoaded", show, { once: true });
}

/** For tests: forget the loaded client and queue. */
export function resetAnalyticsForTests() {
  client = null;
  off = false;
  queue.length = 0;
}

export function queuedForTests() {
  return [...queue];
}
