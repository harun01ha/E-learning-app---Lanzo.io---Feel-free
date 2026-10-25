# Known issues

- Placeholder landing page uses a working name; brand and final copy pending.
- `/api/sentry-test` throws on purpose to confirm Sentry works. Remove it once the first error appears in Sentry.
- PostHog runs without cookies (memory only), so a returning visitor counts as new. Add a consent banner and switch to normal storage before the friends beta.
- The build environment cannot reach `*.vercel.app` or `*.supabase.co`, so live checks are done by the founder in the browser.
- No Content-Security-Policy header yet; added once external hosts are known.
- The shadcn CLI cannot reach its registry from the build environment, so UI
  components are added by hand for now.
