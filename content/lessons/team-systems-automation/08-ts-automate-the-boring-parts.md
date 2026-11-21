---
slug: ts-automate-the-boring-parts
title: Automate the boring parts with Zapier, Make and AI
summary: Find repeated tasks that need no judgement and let software do them, with AI used carefully and labelled honestly.
outcome: One weekly task runs automatically, with an alert if it fails.
estMinutes: 60
difficulty: medium
estCostText: Free plans exist; paid plans from about $10 to $30 a month [verify]
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Free plan limits and prices change; check current plans. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Shopify Help Center: Marketing automations",
      url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations",
      note: Example of built-in automations,
    }
---

::: why
Software never forgets, never gets tired and works at 3 a.m. Tasks with the same steps every time (copying order data, saving files, sending reminders) are perfect for automation. Your helpers and you then spend time on work that needs a human.
:::

## Use built-in automation first

Before adding a new tool, check what your platform already does:

- Shopify Flow and marketing automations, Etsy's automatic messages, Amazon's buyer messages, YouTube's scheduled uploads, Payhip's emails, email tools' sequences.

## Then connect apps

Tools like **Zapier** and **Make** connect apps with "when this happens, do that" rules:

::: tool Zapier
Connect apps and build automations.
:::

::: tool Make
Connect apps and build automations.
:::

| Trigger (when)              | Action (do)                                    |
| --------------------------- | ---------------------------------------------- |
| New order over $150         | Send a message to your team chat               |
| New 1 to 3 star review      | Add a row to a "fix list" sheet                |
| New client form submitted   | Create a project card and send a welcome email |
| New invoice from a supplier | Save the PDF to this month's receipts folder   |

## Adding AI carefully

AI steps can draft replies, sort messages or summarise feedback. Rules:

- A human checks anything a customer or client will see, at least until you trust it.
- Never paste personal customer data into tools that are not approved for it (check the tool's privacy settings and your privacy policy).
- If customers talk to an AI assistant, say so clearly. Do not pretend it is a person.

## Before you start

- **Your time audit** with a task marked A.
- **A free account** at zapier.com or make.com.
- **The two apps** the automation connects, with logins.

## Do it, step by step

::: step 1. Pick the task
Choose one A task with the same steps each time. Write the trigger and the action in one sentence: "When a new order over $150 comes in, post it in team chat".

**You know it worked when** the sentence has exactly one trigger and one action.
:::

::: step 2. Check built-in options
Open your store or platform settings and search "automation" or "flow" (Shopify Flow is under **Apps**). If it can do the job, use it and stop.

**You know it worked when** you know whether a built-in tool covers it.
:::

::: step 3. Build it in Zapier
Click **Create**, then **Zap**. Choose the trigger app and event, sign in, and run **Test trigger**. Add an action step, choose the app and event, and map the fields from the trigger.

**You know it worked when** the Test trigger shows sample data and the action fields use it.
:::

::: step 4. Test with a fake entry
Create a test order or entry. Turn the Zap on. Check the result appears in the destination.

**You know it worked when** the fake entry produced the right result with no manual work.
:::

::: step 5. Add a failure alert
In the Zap's settings (or Make's scenario settings) turn on email notifications for errors.

**You know it worked when** your email is listed for failure alerts.
:::

::: step 6. Document it
Add a short SOP: what it does, where it lives, who owns it, how to pause it, and the hours per month it saves.

**You know it worked when** the SOP page is filed with your other SOPs.
:::

## If something goes wrong

- **Zap stops on a free plan:** check the task limit in the plan page.
- **Wrong data lands in the destination:** pause it and fix the field mapping.
- **A customer sees an AI reply:** tell customers clearly and review before sending.

::: callout mistake
Automating a messy process. If the steps change every time, write and fix the SOP first. Automation copies chaos faster.
:::

::: checklist Automation

- I used a built-in automation where possible
- One task now runs automatically
- I get an alert if it fails
- It is documented
  :::

::: assignment note My first automation
Write the trigger, the action, the tool used and the hours a month it saves.
:::
