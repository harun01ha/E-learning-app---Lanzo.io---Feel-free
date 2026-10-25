# Database schema (planned)

Not created yet; this is the target for M1 to M6. Full detail is in section 8
of the discovery proposal.

## Content (written in the CMS, readable when published)

tracks, business_models, model_tags, roadmaps, phases, roadmap_phases
(reusable phases), modules, lessons (blocks stored as ordered JSON), tasks,
milestones, resources, lesson_resources, tools, lesson_tools, media,
quiz_questions, quiz_options.

Every content table has `status` (draft, in_review, published, archived),
`slug`, `position`, `created_at`, `updated_at`. Text fields are stored per
language.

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
