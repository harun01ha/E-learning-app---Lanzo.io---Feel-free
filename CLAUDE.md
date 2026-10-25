# Project rules for Claude

This is an EdTech platform that guides beginners from zero to a first online
business launch through step-by-step routes. The founder (Harun) is
non-technical: explain decisions in plain language.

Read `AGENTS.md` too: this project uses a recent Next.js whose APIs may differ
from training data. Check `node_modules/next/dist/docs/` before using an API.

## Working rules

- Work in small milestones (see `docs/roadmap.md`). One pull request per
  milestone or smaller.
- Ask before architecture changes, new major dependencies, or anything
  destructive (database drops, data deletes, force pushes).
- Never put secrets in code or in client components. Server-only env vars are
  validated in `src/lib/env.ts` and listed in `.env.example`.
- Never use mock data in production without labelling it clearly.
- Never claim something works without running it. Before a PR:
  `npm run lint && npm run typecheck && npm run format:check && npm test && npm run build`.
- Mobile-first: check 390px width and dark mode for any UI change.
- Record important decisions in `docs/decisions.md`.

## Stack

Next.js (App Router) + TypeScript, Tailwind CSS v4, shadcn/ui (components are
copied into `src/components/ui`), Vitest + Testing Library. Planned: Supabase
(Postgres, Auth, Storage), Payload CMS, Stripe, Vercel, PostHog, Sentry.

## Layout

- `src/app` routes
- `src/components/ui` shadcn/ui primitives
- `src/components/<area>` product components
- `src/lib` utilities and env validation
- `docs/` product and technical documentation
