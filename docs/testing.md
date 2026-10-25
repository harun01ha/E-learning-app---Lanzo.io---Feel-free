# Testing

| Kind              | Tool                                 | What                                                                         | When          |
| ----------------- | ------------------------------------ | ---------------------------------------------------------------------------- | ------------- |
| Unit              | Vitest                               | Pure logic: utilities, env validation, later quiz scoring and progress maths | Every PR (CI) |
| Component         | Vitest + Testing Library             | Components render the right content and accessible roles                     | Every PR (CI) |
| Build             | `next build`                         | The app compiles and pages prerender                                         | Every PR (CI) |
| Database security | SQL tests against a local Supabase   | Row Level Security denies cross-user access                                  | From M3       |
| End-to-end        | Playwright                           | Sign-up, lesson, task, milestone, checkout flows                             | From M4       |
| Manual            | Phone-size and dark-mode screenshots | Every UI change                                                              | Every PR      |

Current tests (M0): `cn` utility, env validation, landing page content and
link target.
