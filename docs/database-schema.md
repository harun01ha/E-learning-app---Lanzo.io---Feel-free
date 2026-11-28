# Database schema

Content tables exist (M1). Learner and billing tables are the target for M3 to M6;
full detail is in section 8 of the discovery proposal.

## Content (Payload CMS, built in M1)

Collections in `src/cms/collections`, tables in the `payload` schema.

| Admin name | Collection        | Holds                                                                                                                                                                          |
| ---------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tracks     | `categories`      | name, description, slug, position                                                                                                                                              |
| Routes     | `business-models` | track, summary, budget range (USD), weekly hours, difficulty, risk, camera/inventory/client flags, time to first result, risks, quiz tags                                      |
| Roadmaps   | `roadmaps`        | route, version, estimated hours, ordered phases                                                                                                                                |
| Phases     | `phases`          | outcome, milestone (title, description, icon), ordered modules, access (free/premium). Reusable across roadmaps                                                                |
| Modules    | `modules`         | outcome, ordered lessons                                                                                                                                                       |
| Lessons    | `lessons`         | summary, "what you will achieve", "why this matters", body blocks, minutes, difficulty, cost, next-lesson override, sources, facts to verify, last verified, review by, access |
| Resources  | `resources`       | external videos, guides and articles: kind, language, publisher, author, dates, link status, licence note, embed allowed                                                       |
| Tools      | `tools`           | name, URL, cost, free plan, affiliate, last checked                                                                                                                            |
| Media      | `media`           | uploads with alt text, rights, source, credit                                                                                                                                  |

Lesson body blocks (`src/cms/blocks`): instruction step, image, callout (tip, warning, common mistake), resource, tool, checklist, assignment, text.

- Order lives in the parent: a roadmap lists its phases, a phase its modules, a module its lessons. That is how one phase is shared by many roadmaps.
- Drafts and versions on routes, roadmaps, phases, modules and lessons (last 2 versions kept).
- Text fields are stored per language (en, es, zh, ru); an untranslated field falls back to English.
- Tickable tasks are the checklist items and assignments inside lessons. Learner progress (M4) will point at lesson + block id + item id, so there is no separate tasks table.
- Content is readable through the REST API by logged-in admins only. The site reads it on the server through Payload's local API.

## Learner data (private per user, Row Level Security)

profiles, quiz_attempts, enrollments, task_completions, lesson_completions,
milestone_completions, model_interest, content_reports.

Rule: a user can read and write only rows where `user_id = auth.uid()`;
admins via an `is_admin()` function.

## Billing (written only by the Stripe webhook)

plans, subscriptions, stripe_events (idempotency).

## Rules

- Progress percentages are computed from completions, never stored.
- Archiving hides content but keeps rows, so nobody loses progress.
- Every schema change is a migration in the repository. Destructive changes
  are explained and approved before they run.
