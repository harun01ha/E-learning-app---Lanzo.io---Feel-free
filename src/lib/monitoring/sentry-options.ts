// Shared Sentry settings for browser, server and edge code.
// Sentry stays off when no DSN is set (local development, tests).
export function sentryOptions(dsn: string | undefined) {
  return {
    dsn,
    enabled: Boolean(dsn),
    environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
    // Record 10% of requests for performance data; errors are always sent.
    tracesSampleRate: 0.1,
    // Never attach IP addresses, cookies or other personal data.
    sendDefaultPii: false,
  };
}
