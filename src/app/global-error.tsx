"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

// Last-resort error page, shown if the root layout itself fails.
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          padding: "2rem 1rem",
          maxWidth: "32rem",
          margin: "0 auto",
          colorScheme: "light dark",
        }}
      >
        <h1>Something went wrong</h1>
        <p>We have been notified and are looking into it. Please try again.</p>
      </body>
    </html>
  );
}
