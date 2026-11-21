---
slug: first-zapier-or-make-automation
title: Your first automation in Zapier or Make
summary: Build a working form-to-spreadsheet-to-email automation step by step on a free plan, and learn the habits (naming, test data, filters) that make automations reliable.
outcome: You have a working automation that adds form entries to a spreadsheet and sends an email.
estMinutes: 60
difficulty: medium
estCostText: Free plans
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Steps are general because each tool's screens change; free plan limits change, so check the pricing page. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources: []
---

::: why
Your first automation teaches the pattern behind every other one: trigger, connect, map data, test, turn on. Building it with your own test accounts means no risk, and it becomes a practice project for your portfolio.
:::

## What you'll build

**When** someone fills in a form → **add** a row to a spreadsheet → **send** a thank-you email → **notify** you.

You'll need: a free Zapier or Make account, a free form tool (Google Forms or similar), a Google Sheet, and your work email.

::: tool Zapier
Connect apps and build automations.
:::

::: tool Make
Connect apps and build automations.
:::

## Step by step

**See this screen:** [Zapier Help: Zap workflows quick start guide](https://help.zapier.com/hc/en-us/articles/22234847450893-Zap-workflows-quick-start-guide)

1. **Create the form** with name, email and "What do you need help with?".
2. **Create the spreadsheet** with matching column headers.
3. **Start a new automation** and choose the form tool as the **trigger** ("new response").
4. **Connect your account** when asked. This gives the tool permission.
5. **Submit a test entry** in the form with fake details, then load it as sample data.
6. **Add the spreadsheet step** ("add row") and **map** each field to the right column.
7. **Add the email step**. Use the form's email field as the recipient and write a short message using their name.
8. **Add a notification step** to yourself (email or chat).
9. **Test each step**, then turn it on.
10. **Submit a second real test** and check every result arrived.

## Habits of a professional

- **Name everything clearly:** "Website enquiry → Sheet + welcome email (Client X)".
- **Use filters:** only continue if the email field isn't empty, or if a message isn't spam.
- **Use test data** that's obviously fake ("Test Person", test@example.com) and delete it after.
- **Count the tasks:** each step that runs usually counts towards the plan's monthly limit. Estimate monthly volume before you pick the client's plan.

::: callout warning
An email step sends real emails. Always test with your own address first, and check what happens if a field is empty before turning it on for a client.
:::

## Do it, step by step

::: step 1. Create the form and sheet

1. Create a Google Form with name, email and "What do you need help with?".
2. Create a Google Sheet with matching column headers: Name, Email, Need, Date.
3. Sign up for a free Zapier or Make account.

**You know it worked when** the form, sheet and automation account exist.
:::

::: step 2. Build the trigger and actions

1. Start a new automation and choose Google Forms "new response" as the trigger; connect your Google account when asked.
2. Submit a test entry with fake details and load it as sample data.
3. Add "add row" to the sheet and map each field; add an email step using the form's email and their name; add a notification to yourself.

**You know it worked when** the automation has a trigger and three actions mapped.
:::

::: step 3. Test

1. Run the test for each step.
2. Check the sheet has a new row, the test email arrived, and you got the notification.
3. Fix any field that landed in the wrong column.

**You know it worked when** a test entry goes through every step correctly.
:::

::: step 4. Turn it on

1. Publish or turn on the automation.
2. Submit one more real-looking entry.
3. Check the run history shows success.

**You know it worked when** the automation runs on its own and the history shows success.
:::

## If something goes wrong

- **Trigger finds no data:** submit a new form entry after connecting, then reload sample data.
- **Fields in the wrong columns:** remap each field in the sheet step.
- **Email not received:** check spam and the recipient field.
- **Free plan limits reached:** check task limits on the pricing page.

::: checklist First automation working

- Form, sheet, email and notification all work
- Automation and steps clearly named
- A filter stops empty entries
- I know roughly how many tasks a month it would use
  :::

::: assignment note Record it
Record a 2-minute screen video: fill the form, show the row appear, show the email arrive. This is your first automation portfolio piece. Label it as a practice project.
:::
