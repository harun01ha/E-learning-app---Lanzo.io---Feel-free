---
slug: ai-steps-costs-and-keys
title: "Adding AI steps: model costs, API keys and keeping them safe"
summary: How to add an AI step to an automation (sorting, summarising, drafting), write instructions that give reliable results, estimate the cost, and handle API keys safely.
outcome: Your practice automation has an AI step with clear instructions, a cost estimate and a safely stored key.
estMinutes: 40
difficulty: medium
estCostText: A few dollars of AI usage for testing
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "AI providers price per amount of text (tokens) and change prices often; students must check the provider's pricing page. Key-handling rules are standard practice. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources: []
---

::: why
An AI step turns a simple automation into something that can read, sort and write. That's what businesses mean when they ask for "AI automation". It also adds a cost per run and a key that, if leaked, lets strangers spend the client's money.
:::

## Jobs AI steps do well

| Job       | Example                                                            |
| --------- | ------------------------------------------------------------------ |
| Sort      | Label each enquiry as Sales, Support, Partnership or Spam          |
| Extract   | Pull name, company, budget and deadline from a messy email         |
| Summarise | Turn a long customer email or call transcript into 3 bullet points |
| Draft     | Write a first reply for a person to check and send                 |

## Instructions that give reliable results

1. **Give a role and a goal:** "You sort enquiries for a wholesale coffee roaster."
2. **List the exact options:** "Reply with only one word: Sales, Support, Partnership or Spam."
3. **Give examples** of each category.
4. **Say what to do when unsure:** "If unsure, reply Review."
5. **Ask for a fixed format** (one word, or a simple list of fields) so the next step can use it.

Test with at least 20 real-looking examples and count mistakes before going live.

## Costs

AI providers charge by the amount of text processed (counted in "tokens"). Short sorting steps usually cost very little per run; long documents and the most powerful models cost more.

To estimate:

1. Run the step 10 times with typical inputs.
2. Check the usage page of the AI provider for the cost.
3. Multiply by the expected monthly volume, and add a safety margin.
4. Tell the client the estimate in writing, and set a **spending limit** in the provider's account.

## API keys: the safety rules

- The client should **create their own AI provider account** and key, so they pay for and own the usage.
- Store keys only in the automation tool's **credentials** section, never in a note, email or chat message.
- Set **spending limits** and usage alerts in the provider's account.
- If a key may have leaked, **delete it and create a new one** straight away.

::: callout warning
**Client data and AI.** Before sending customer data to an AI provider, check the provider's data settings (for example whether data is used for training) and get the client's written approval. In the EU, the client's privacy policy must cover it.
:::

## Do it, step by step

::: step 1. Pick an AI step
Choose a simple task.

**You know it worked when** chosen.
:::

::: step 2. Store the key safely
Use the tool secret store.

**You know it worked when** key is not in text.
:::

::: step 3. Estimate cost
Price per run times volume.

**You know it worked when** number written.
:::

## If something goes wrong

- **Key leaked:** revoke and create a new one.
- **Costs rise:** set a limit.
- **Never share keys.**

::: checklist AI step added

- AI step has role, options, examples and an "unsure" rule
- Tested with 20 examples and mistakes counted
- Monthly cost estimated
- Key stored in credentials with a spending limit
  :::

::: assignment note Add AI sorting
Add an AI step to your lesson 2 automation that sorts each form message into categories, and sends only "Sales" ones to your notification. Write down the accuracy from your 20 tests.
:::
