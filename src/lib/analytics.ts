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
let client: PostHog | null = null;
const queue: [AnalyticsEvent, EventProps | undefined][] = [];

/** Counts one step. Never throws: analytics must not break the app. */
export function track(event: AnalyticsEvent, props?: EventProps) {
  try {
    if (client) client.capture(event, props);
    else if (queue.length < MAX_QUEUE) queue.push([event, props]);
  } catch {
    // Ignore.
  }
}

/** Loads PostHog once the browser is idle, then sends anything queued. */
export function startAnalytics(token: string | undefined, host: string) {
  if (!token || typeof window === "undefined") return;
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

/** For tests: forget the loaded client and queue. */
export function resetAnalyticsForTests() {
  client = null;
  queue.length = 0;
}

export function queuedForTests() {
  return [...queue];
}
