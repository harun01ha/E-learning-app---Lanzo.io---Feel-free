# Known issues

- Placeholder landing page uses a working name; brand and final copy pending.
- Analytics (PostHog) and error monitoring (Sentry) not connected yet.
- The build environment cannot reach `*.vercel.app` or `*.supabase.co`, so live checks are done by the founder in the browser.
- No Content-Security-Policy header yet; added once external hosts are known.
- The shadcn CLI cannot reach its registry from the build environment, so UI
  components are added by hand for now.
