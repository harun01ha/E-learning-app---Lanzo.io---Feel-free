# Known issues

- Landing page copy is still a first draft (the name Lanzo and the icon are final).
- PostHog runs without cookies (memory only), so a returning visitor counts as new. Add a consent banner and switch to normal storage before the friends beta.
- The build environment cannot reach `*.vercel.app` or `*.supabase.co`, so live checks are done by the founder in the browser.
- No Content-Security-Policy header yet; added once external hosts are known.
- The shadcn CLI cannot reach its registry from the build environment, so UI
  components are added by hand for now.
- Database SSL is encrypted but not certificate-verified until `SUPABASE_DB_CA` (Supabase's public CA certificate) is added in Vercel.
- Preview deployments have no database, so `/admin` only works on the live site. This is on purpose: previews must never change production data.
- `npm audit` reports issues in Payload's dependencies: happy-dom (high, used only when converting rich text on the server), and esbuild/drizzle-kit (moderate, development tools). No patched Payload release yet; check again when upgrading Payload.
- Media uploads go to Vercel Blob only when `BLOB_READ_WRITE_TOKEN` is set (Vercel sets it when a Blob store is connected to the project). Without it, uploads fall back to local disk, which does not work on Vercel. Blob files are public by URL, so never upload private material to the media library. The app never shows the Blob address: lesson pictures load through `/api/media/file/…` (pictures only, one at a time) and toolkit files through `/api/download/…` (signed-in learners only), so someone would need the store's address to reach a file directly.
- Lesson tables use Payload's experimental table feature. The student lesson page (M3) must render tables and let wide ones scroll sideways on phones.
