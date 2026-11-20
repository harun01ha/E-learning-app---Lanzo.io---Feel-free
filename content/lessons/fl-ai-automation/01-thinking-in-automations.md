---
slug: thinking-in-automations
title: "Thinking in automations: trigger, steps, result"
summary: How to map a business process on paper, spot the parts worth automating, and understand APIs and webhooks in plain words before touching any tool.
outcome: You can map a real process as trigger, steps and result, and mark which steps to automate.
estMinutes: 30
difficulty: easy
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Method and 'worth automating' rules are our guidance. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources: []
---

::: why
Most failed automation projects fail before any tool is opened: the process wasn't understood, or the wrong step was automated. Mapping first is quick, and it's also what clients pay for: someone who understands their business well enough to fix it.
:::

## Map the process first

Ask the client to walk you through the task while you write each step. Example (an online shop's wholesale enquiries):

1. Enquiry arrives through the website form. (**Trigger**)
2. Owner reads it and decides if it's a real wholesale buyer.
3. Owner copies name, company, country and quantity into a spreadsheet.
4. Owner emails the wholesale price list.
5. Owner sets a reminder to follow up in 5 days.
6. Result: buyer has prices; owner has a record and a reminder.

## Which steps to automate

A step is worth automating when it is:

- **Repeated** often (several times a week or more)
- **Rule-based** (same action every time) or **judgement that AI can do well with checks** (sorting messages)
- **Boring and error-prone** for a person (copying data)

Keep a person in the loop for steps where a mistake is costly or the relationship matters (big quotes, complaints).

In the example: steps 3, 4 and 5 are easy rule-based automations; step 2 can be an AI step with the owner approving; nothing should send a final quote without the owner checking.

::: image fl-ai-automation-01-d.png
The wholesale enquiry example: trigger, steps to automate, the step a person checks, and the result.
:::

## APIs and webhooks in plain words

- **API:** a door that one app opens so other apps can read or send information, using a key. Automation tools use these doors for you.
- **Webhook:** an app knocks on your automation's door the moment something happens ("new order!"), instead of your automation checking every few minutes.
- **Polling:** your automation checks an app every few minutes for anything new. Simpler, but slower.

You don't need to code these. You need to know they exist, and that each connection needs permission (a login or key) that must be kept safe.

::: callout tip
Before quoting, measure: how many times a week does this happen, and how long does it take each time? "This saves you 3 hours a week" sells better than "I'll build an automation".
:::

## Do it, step by step

::: step 1. Map a real process

1. Pick one process a business does often, for example handling a wholesale enquiry from a website form.
2. Write every step in order, like the lesson's example: enquiry arrives (trigger), owner reads it, copies data to a sheet, emails the price list, sets a follow-up reminder.
3. Write the result at the end: "buyer has prices; owner has a record and a reminder".

**You know it worked when** the process is written as numbered steps from trigger to result.
:::

::: step 2. Mark the steps to automate

1. Mark steps that are repeated often, rule-based, or boring and error-prone, like copying data.
2. Mark judgement steps AI can do with checks, such as sorting messages, with "AI + human approval".
3. Mark steps that must stay human, like sending a final quote.

**You know it worked when** every step is marked automate, AI with approval, or human.
:::

::: step 3. Write the trigger and result

1. Write the trigger in one line, for example "new form response".
2. Write the result the owner wants in one line.
3. Estimate the time saved per week, for example 15 enquiries x 10 minutes = 2.5 hours.

**You know it worked when** trigger, result and time saved are written.
:::

::: step 4. Draw it simply

1. Draw boxes and arrows on paper or in a free tool like Excalidraw.
2. Label each box with the app it uses (form, sheet, email).
3. Keep the drawing for the build in the next lesson.

**You know it worked when** a simple drawing of the automation exists.
:::

## If something goes wrong

- **Process has too many steps:** automate the 2 or 3 most repeated ones first.
- **Owner can't describe the steps:** watch them do it once and write it down.
- **Everything needs judgement:** start with copying data, the safest win.
- **Not sure it's worth it:** if it happens less than weekly, it may not be.

::: checklist Before you continue

- I can map a process into numbered steps
- I know which steps are worth automating
- I know what an API, a webhook and polling are
  :::

::: assignment note Map one process
Pick a repeated task from your own life or a business you know (invoices, sign-ups, orders). Map every step, mark trigger and result, and circle the steps you'd automate. Estimate weekly time spent.
:::
