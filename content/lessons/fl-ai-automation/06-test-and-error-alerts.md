---
slug: automation-testing-error-alerts
title: Testing, error alerts and what happens when something breaks
summary: How to test an automation properly, set up alerts so failures are noticed, handle apps that change, and plan what the client does when something stops.
outcome: Your practice automation has an error alert and a written "if it breaks" plan.
estMinutes: 35
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Testing and alert practices are general; tool menus differ. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources: []
---

::: why
Automations break: a password changes, an app updates, a form gets a new field. A silent failure means lost leads or orders, and the client finds out weeks later. Alerts and a clear plan turn a disaster into a five-minute fix, and they're a reason clients pay you monthly.
:::

## Test properly

| Test         | What to check                                               |
| ------------ | ----------------------------------------------------------- |
| Normal case  | Typical input goes through every step correctly             |
| Missing data | Empty fields don't break it or send odd emails              |
| Strange data | Very long text, emojis, other languages, wrong email format |
| Duplicates   | Same entry twice doesn't create two rows or two emails      |
| Volume       | Ten entries at once all go through                          |
| AI step      | 20 examples tested and mistakes counted (lesson 4)          |

## Error alerts

- Turn on the tool's **error notifications** so failed runs email or message you and the client.
- In n8n, set an **error workflow** that sends an alert with the workflow name and error.
- Add a **weekly heartbeat**: a small automation that confirms "X entries processed this week". If it stops arriving, something's wrong.

## When apps change

Connected apps change their fields and logins. Common causes of failure:

- Expired connections (reconnect the account)
- Renamed spreadsheet columns or form fields
- Hitting the plan's monthly task limit
- AI provider spending limit reached

## The "if it breaks" plan

Write this for every client automation:

1. Who gets the alert.
2. What the client does manually in the meantime ("check the form inbox daily").
3. How to contact you, and your response time (from your care plan).
4. How to pause the automation.

::: callout mistake
Building an automation and never looking at it again. Check every client automation's run history at least once a month, or offer it as part of a care plan.
:::

## Do it, step by step

::: step 1. Test properly
Use edge cases.

**You know it worked when** tests recorded.
:::

::: step 2. Add an alert
Send an email on error.

**You know it worked when** alert tested.
:::

::: step 3. Write the plan
What if it breaks.

**You know it worked when** plan written.
:::

## If something goes wrong

- **Alerts spam:** filter.
- **App changes:** retest monthly.
- **Keep logs.**

::: checklist Ready for real use

- All six tests done
- Error notifications on
- Weekly heartbeat set up
- "If it breaks" plan written
  :::

::: assignment note Break it on purpose
Rename a column in your practice spreadsheet. Check that the error alert arrives, then fix it. Note how long the fix took.
:::
