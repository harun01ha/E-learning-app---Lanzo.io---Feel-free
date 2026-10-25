import * as Sentry from "@sentry/nextjs";

import { sentryOptions } from "@/lib/monitoring/sentry-options";

// Runs once when a server instance starts.
export function register() {
  Sentry.init(
    sentryOptions(process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN),
  );
}

// Reports errors thrown while rendering pages or running route handlers.
export const onRequestError = Sentry.captureRequestError;
