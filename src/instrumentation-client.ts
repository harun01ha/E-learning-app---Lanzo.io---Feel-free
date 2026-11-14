import * as Sentry from "@sentry/nextjs";

import { startAnalytics } from "@/lib/analytics";
import { sentryOptions } from "@/lib/monitoring/sentry-options";

// Runs in the browser before the app becomes interactive. Keep it small:
// everything here is downloaded before the first screen shows. That's why
// the public settings are read directly here instead of through lib/env
// (which brings the zod validation library, about 60 KB, into every page).
// Both settings are optional: empty means switched off.
const sentryDsn = process.env.NEXT_PUBLIC_SENTRY_DSN || undefined;
const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || undefined;
const posthogHost =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

Sentry.init(sentryOptions(sentryDsn));

// Analytics loads later, after the page is ready (see lib/analytics.ts).
startAnalytics(posthogToken, posthogHost);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
