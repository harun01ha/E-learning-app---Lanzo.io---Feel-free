---
slug: automation-testing-error-alerts
title: Testing, error alerts and what happens when something breaks
summary: How to test an automation properly, set up alerts so failures are noticed, handle apps that change, and plan what the client does when something stops.
outcome: Your practice automation has an error alert and a written "if it breaks" plan.
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Testing and alert practices are general; tool menus differ. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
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

1. Test normal entries, empty fields, wrong formats and very long text.
2. Test the AI step with 20 examples.
3. Write results in a test sheet.

**You know it worked when** a test sheet with results exists.
:::

::: step 2. Add an error alert

1. Turn on the tool's error notifications so failed runs email you and the client.
2. In n8n, set an error workflow that sends the workflow name and error.
3. Add a weekly heartbeat: "X entries processed this week".

**You know it worked when** an error alert and heartbeat are set.
:::

::: step 3. Write the "if it breaks" plan

1. Who gets the alert; what the client does manually meanwhile.
2. How to contact you and your response time.
3. How to pause the automation.

**You know it worked when** the plan is written.
:::

::: step 4. Check after app changes

1. Note apps change their fields.
2. Test monthly.
3. Update the plan.

**You know it worked when** a monthly test is in your calendar.
:::

## If something goes wrong

- **No alert arrived but it failed:** check notification settings.
- **Heartbeat stopped:** check the run history.
- **Client panics:** follow the plan.
- **App changed a field:** remap and retest.

::: checklist Ready for real use

- All six tests done
- Error notifications on
- Weekly heartbeat set up
- "If it breaks" plan written
  :::

::: assignment note Break it on purpose
Rename a column in your practice spreadsheet. Check that the error alert arrives, then fix it. Note how long the fix took.
:::
