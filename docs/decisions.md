# Decisions log

Newest first.

| Date       | Decision                                                       | Why                                                                                                          | Alternatives considered       |
| ---------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| 2026-10-25 | shadcn/ui components added by hand in M0                       | The shadcn registry host is blocked from the build environment; components are plain source files either way | Wait for network access       |
| 2026-10-25 | Next.js 16.4                                                   | Latest stable; supported by Payload CMS 3.92 (peer range includes >=16.3.3)                                  | Next.js 15.x                  |
| 2026-10-25 | Prices in USD                                                  | Global English-speaking audience; founder had no preference                                                  | EUR                           |
| 2026-10-25 | No waitlist page before launch                                 | Founder's choice: no community yet, will use ads once the app works                                          | Waitlist to collect demand    |
| 2026-10-25 | Full catalog (10 routes) at launch                             | Founder's choice; not in a rush                                                                              | Launch with 1 to 3 routes     |
| 2026-10-25 | Pilot route: Shopify dropshipping                              | Founder's priority is e-commerce; reuses most of the foundation; lower start cost than FBA                   | Amazon FBA                    |
| 2026-10-25 | Payload CMS inside the app                                     | Ready admin UI (drafts, blocks, ordering, uploads) with one database and one deploy                          | Sanity (hosted), custom admin |
| 2026-10-25 | Responsive web + PWA first, native apps later                  | One codebase; backend stays mobile-ready                                                                     | React Native / Expo now       |
| 2026-10-25 | Rules-based quiz scoring                                       | Transparent, cheap, testable; AI layer can be added later                                                    | AI recommendations            |
| 2026-10-25 | Translation-ready from day one, English content only at launch | Cheap now, expensive to retrofit                                                                             | Add i18n later                |
