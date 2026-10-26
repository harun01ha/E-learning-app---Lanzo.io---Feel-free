# Known issues

- Placeholder landing page uses a working name; brand and final copy pending.
- PostHog runs without cookies (memory only), so a returning visitor counts as new. Add a consent banner and switch to normal storage before the friends beta.
- The build environment cannot reach `*.vercel.app` or `*.supabase.co`, so live checks are done by the founder in the browser.
- No Content-Security-Policy header yet; added once external hosts are known.
- The shadcn CLI cannot reach its registry from the build environment, so UI
  components are added by hand for now.
- Database SSL is encrypted but not certificate-verified until `SUPABASE_DB_CA` (Supabase's public CA certificate) is added in Vercel.
- Preview deployments have no database, so `/admin` only works on the live site. This is on purpose: previews must never change production data.
- `npm audit` reports issues in Payload's dependencies: happy-dom (high, used only when converting rich text on the server), and esbuild/drizzle-kit (moderate, development tools). No patched Payload release yet; check again when upgrading Payload.
- Media uploads are stored on local disk, which does not work on Vercel. A storage service (Vercel Blob or Supabase Storage, founder deciding) must be connected before uploading images on the live site.
