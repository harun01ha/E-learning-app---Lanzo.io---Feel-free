import * as Sentry from "@sentry/nextjs";

import { startAnalytics } from "@/lib/analytics";
import { publicEnv } from "@/lib/env";
import { sentryOptions } from "@/lib/monitoring/sentry-options";

// Runs in the browser before the app becomes interactive. Keep it small:
// everything here is downloaded before the first screen shows.

Sentry.init(sentryOptions(publicEnv.NEXT_PUBLIC_SENTRY_DSN));

// Analytics loads later, after the page is ready (see lib/analytics.ts).
startAnalytics(
  publicEnv.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  publicEnv.NEXT_PUBLIC_POSTHOG_HOST,
);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
