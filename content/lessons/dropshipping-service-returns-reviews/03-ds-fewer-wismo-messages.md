---
slug: ds-fewer-wismo-messages
title: Fewer "where is my order" messages
summary: Cut the most common customer message by fixing expectations before purchase and communication after it.
outcome: Your WISMO messages per 100 orders are measured and reduced with five specific fixes.
estMinutes: 40
difficulty: easy
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Written 2026-11-17. Click paths in Shopify, the help desk and review apps are from memory and search snippets because the help centres could not be opened; re-check before public launch. Method is our guideline."
sources: []
---

::: why
"Where is my order?" (WISMO) messages take time, and each one is a worried customer who may file a chargeback or leave a bad review. They are mostly caused by unclear expectations, not slow delivery. Fixing expectations is cheaper than faster shipping.
:::

## Before you start

- **Your help desk with the `where-is-my-order` tag** (previous lesson).
- **Your order count** for the last two weeks, from Shopify (Orders, filter by date).
- **Your tracking page** and delivery window from the daily operations phase.

## Measure it

**WISMO rate = WISMO messages ÷ orders × 100.** For example, 12 messages on 150 orders is 8 per 100 orders.

## Five fixes

| Fix                                    | Where                                                               |
| -------------------------------------- | ------------------------------------------------------------------- |
| 1. Honest delivery range               | Product page, cart, checkout, confirmation email                    |
| 2. "What happens next" in confirmation | Processing days, when tracking arrives, how long it takes to update |
| 3. Branded tracking page               | Link in every shipping email                                        |
| 4. Proactive delay message             | Sent when a parcel stops moving                                     |
| 5. FAQ on contact page                 | Above the contact form, with the tracking page link                 |

## Do it, step by step

::: step 1. Measure your rate in a sheet
In your tracker add a tab "WISMO". Headers: Week, Orders, WISMO messages, Rate. In D2 type `=IF(B2=0,"",C2/B2*100)`. Fill in the last two weeks from your help desk tag count and Shopify.

**You know it worked when** D2 shows a number. For 150 orders and 12 messages it must show 8.
:::

::: step 2. Fix the delivery range everywhere
Open your product page, your cart notice and your checkout text. Use the same range, for example "7 to 12 business days". In Shopify open **Settings**, then **Notifications**, and open the order confirmation. Check it shows the same range.

**You know it worked when** you see the same range on four screens.
:::

::: step 3. Add the "what happens next" line
In the order confirmation email add: "Your order is being prepared. You will get a tracking link within DAYS days. Tracking can take 2 to 3 days to show the first update, this is normal." Use Preview to send it to yourself.

**You know it worked when** the test email has the line.
:::

::: step 4. Check the tracking link and the delay message
Open your shipping email test from the last phase. Make sure the tracking page link works. Check the "still on its way" message is saved and decide who sends it, and when (for example when a parcel has no new scan for 5 days).

**You know it worked when** the link works and the delay message has an owner and a trigger.
:::

::: step 5. Put the FAQ above the form
On your Contact page add three questions: "Where is my order?", "How long is delivery?", "How do I return?", each with a short answer and a link.

**You know it worked when** the live page shows the FAQ above the contact form.
:::

::: step 6. Measure again in two weeks
Set a reminder. Fill in the next two weeks in your WISMO tab and compare the rate.

**You know it worked when** you have two rates side by side and a sentence about what changed.
:::

## If something goes wrong

- **The rate did not fall.** Check whether customers really see your range. Open your store on your phone and look from the product page to the confirmation email.
- **Messages are about tracking that does not update.** That is a supplier or carrier problem; see "Delivery problems".
- **Very low order count.** One message can swing the rate. Judge after at least 50 orders.

::: callout mistake
Showing an optimistic delivery time to win the sale. It wins the order and loses the customer, and it can break the FTC Mail Order Rule if you cannot ship on time.
:::

::: checklist Fewer WISMO

- WISMO rate measured in my sheet
- Same delivery range on all pages and emails
- "What happens next" line added
- FAQ above my contact form
- Measured again after two weeks
  :::

::: assignment note My WISMO rate
Write your WISMO rate before and after the fixes.
:::
