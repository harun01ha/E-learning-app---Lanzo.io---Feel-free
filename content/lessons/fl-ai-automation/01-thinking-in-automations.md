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
verifyNotes: "Method and 'worth automating' rules are our guidance. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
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

::: step 1. Map a process
Write each step on paper.

**You know it worked when** steps are listed.
:::

::: step 2. Mark automatable steps
Circle repetitive ones.

**You know it worked when** marked.
:::

::: step 3. Write trigger and result
One line each.

**You know it worked when** written.
:::

## If something goes wrong

- **Too complex:** shrink.
- **Unclear steps:** watch a person do it.
- **Start with one.**

::: checklist Before you continue

- I can map a process into numbered steps
- I know which steps are worth automating
- I know what an API, a webhook and polling are
  :::

::: assignment note Map one process
Pick a repeated task from your own life or a business you know (invoices, sign-ups, orders). Map every step, mark trigger and result, and circle the steps you'd automate. Estimate weekly time spent.
:::
