# Live dashboard (admin home)

The top of `/admin` shows three live panels, refreshed every 30 seconds
while the tab is open. Times are Dubai time; "today" starts at midnight in
Dubai.

| Panel                      | Source                  | What "now" means               |
| -------------------------- | ----------------------- | ------------------------------ |
| On the website now         | PostHog (lanzo.io only) | seen in the last 5 minutes     |
| Signed in to the app       | `testers.lastSeenAt`    | app open in the last 5 minutes |
| Revenue (website payments) | Paddle API              | live numbers, cached 1 minute  |

## Leaving the team out

- Opening the admin, or signing in to the app with a team account, switches
  that browser's visitor counting off for good (same as `lanzo.io/?notrack`;
  `?track` turns it back on).
- Team emails and test transaction ids are in `src/lib/staff.ts`. Their
  sign-ins, subscriptions and payments are not counted; test payments are
  listed as "your test, not counted".
- "Hide visitors from the UAE" is ticked by default; the panel says how many
  were hidden.

## Setup (once)

Visitors need a PostHog personal API key (the public project token can only
send events, not read them):

1. PostHog > Settings (avatar, bottom left) > Personal API keys > Create.
2. Name it "Lanzo admin dashboard", Organization/project access: the Lanzo
   project only, scope **Query: Read** (nothing else).
3. Copy the key (starts with `phx_`) and add it in Vercel > Project >
   Settings > Environment Variables as `POSTHOG_PERSONAL_API_KEY`
   (Production), then redeploy.

Revenue uses the existing `PADDLE_API_KEY`. If the panel says Paddle refused
the request, give the key read access to transactions, adjustments,
subscriptions and customers in Paddle > Developer tools > Authentication.

Apple (App Store) sales are not included yet; they come from RevenueCat
once the iPhone app is live.
