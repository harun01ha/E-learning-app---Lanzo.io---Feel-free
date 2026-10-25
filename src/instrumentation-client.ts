import * as Sentry from "@sentry/nextjs";
import posthog from "posthog-js";

import { publicEnv } from "@/lib/env";
import { sentryOptions } from "@/lib/monitoring/sentry-options";

// Runs in the browser before the app becomes interactive.

Sentry.init(sentryOptions(publicEnv.NEXT_PUBLIC_SENTRY_DSN));

if (publicEnv.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) {
  try {
    posthog.init(publicEnv.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN, {
      api_host: publicEnv.NEXT_PUBLIC_POSTHOG_HOST,
      defaults: "2026-08-30",
      // Page views on every client-side navigation.
      capture_pageview: "history_change",
      // No cookies or local storage until we add a consent banner (before beta).
      persistence: "memory",
      person_profiles: "identified_only",
      disable_session_recording: true,
    });
  } catch {
    // Analytics must never break the page.
  }
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
