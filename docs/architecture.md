# Architecture

One Next.js app on Vercel, one Supabase project, Payload CMS inside the same
app. One codebase, one database, one deploy.

| Layer                   | Choice                                                                           | Status         |
| ----------------------- | -------------------------------------------------------------------------------- | -------------- |
| Frontend                | Next.js 16 (App Router), TypeScript, React 19                                    | In place (M0)  |
| Styling                 | Tailwind CSS v4, design tokens in `src/app/globals.css`                          | In place (M0)  |
| UI components           | shadcn/ui, copied into `src/components/ui`                                       | In place (M0)  |
| Tests                   | Vitest, Testing Library, jsdom                                                   | In place (M0)  |
| CI                      | GitHub Actions: lint, types, format, tests, build                                | In place (M0)  |
| Hosting                 | Vercel, preview deploy per pull request, functions in `dub1`                     | Live           |
| Database, auth, storage | Supabase (Postgres + RLS, Auth, Storage), Ireland; `/api/health` checks the link | Linked         |
| CMS                     | Payload CMS 3 inside the Next.js app, content in Postgres                        | M1             |
| Payments                | Stripe Checkout, Customer Portal, signed webhooks                                | M6             |
| Analytics               | PostHog                                                                          | Later in M0/M2 |
| Errors                  | Sentry                                                                           | Later in M0    |
| Email                   | Resend                                                                           | M3             |

## Principles

- Server-side rendering for public pages (search engines can index them).
- Premium content is gated on the server; locked content never reaches the browser.
- Secrets only in server code and Vercel environment variables.
- Learner data protected with Postgres Row Level Security.
- Lesson content stored as structured blocks (JSON), so a future native app can render it.
- Translation-ready: CMS fields localized, interface text through a translation library, language in the URL.

## Security headers

Set in `next.config.ts` for every route: `X-Content-Type-Options`,
`Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`,
`Strict-Transport-Security`. A Content-Security-Policy is added once the
external hosts (Supabase, Stripe, PostHog) are known.
