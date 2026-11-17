---
slug: ds-customer-lifetime-value
title: Customer lifetime value
summary: Calculate how much a customer is worth over time, and use it to decide how much you can spend to win one.
outcome: You know your 90-day customer value and repeat rate, and use them in your ad decisions.
estMinutes: 50
difficulty: hard
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Written 2026-11-17. Click paths in Shopify and email tools are from memory and search snippets because help centres could not be opened; re-check before public launch. Simplified method for small stores. The worked example below uses invented numbers."
sources: []
---

::: why
If customers only ever buy once, you must make profit on the first order. If many come back, you can afford to spend a bit more to win them. Customer lifetime value (LTV) tells you which situation you are in, based on your own data, not on guesses.
:::

## Before you start

- **At least 3 months of orders.** If you do not have that yet, read the lesson, try the example, and come back later.
- **Shopify admin**, where you can export orders and customers.
- **Google Sheets or Excel.**
- **Your cost per product** so you can estimate gross profit.

## Two numbers that matter

- **Repeat rate:** share of customers who bought more than once in a period (for example 90 days).
- **90-day customer value:** total gross profit from a group of customers in the 90 days after their first order, divided by the number of customers.

Use gross profit (after product and shipping cost), not revenue.

## A worked example (invented numbers)

100 customers first bought in July. In the next 90 days, 12 of them bought again. Together they made 100 first orders and 14 repeat orders. Average gross profit per order is $15.

- Gross profit: 114 orders × $15 = $1,710
- 90-day value: $1,710 ÷ 100 = $17.10 per customer
- Repeat rate: 12 ÷ 100 = 12%

First order profit is $15, so the extra $2.10 is what repeat buyers add.

## Do it, step by step

::: step 1. Export orders
In Shopify open **Orders**, filter by date to the month you want (at least 90 days ago), and use **Export** to download a CSV. Open it in your sheet. Keep columns: customer email, order date, total, shipping.

**You know it worked when** your sheet has one row per order with the customer email.
:::

::: step 2. Count customers and repeat buyers
Make a column of unique emails. A simple way: copy the email column to a new tab and use **Data, Remove duplicates**. The count of rows left is your customers. Then count how many emails appear more than once, with `=COUNTIF(A:A,A2)` next to each email, and count the rows with a result of 2 or more.

**You know it worked when** you have the customer count and the repeat buyer count.
:::

::: step 3. Add up gross profit
Estimate gross profit per order as total minus product cost minus shipping. If you do not have costs per order, use your average margin from the profit sheet times the order total. Sum it for the 90 days after each customer's first order.

**You know it worked when** you have one gross profit total for the group.
:::

::: step 4. Compute the two numbers
In your sheet type: repeat rate `=repeaters/customers`, and 90-day value `=gross_profit/customers` (use your cell names). Compare the 90-day value with first-order profit.

**You know it worked when** your numbers match the form of the example: a percentage and a dollar amount.
:::

::: step 5. Write your rule
Write: "My maximum cost per first order is $X." Start from first-order profit. If you want to count some repeat value, add no more than half of the extra repeat profit, and only if your cash plan allows.

**You know it worked when** you have one number written where your ad checks will see it.
:::

## If something goes wrong

- **Not enough data.** Use a longer period or wait. Do not guess a repeat rate.
- **Gift products have a very low repeat rate.** That is normal. Focus on first-order profit and AOV.
- **Emails differ for the same person.** Merge by name and address if you can; otherwise accept the error.

::: callout warning
Spending based on future value needs cash today. Never raise ad spend on LTV alone if your 13-week cash plan does not support it.
:::

::: checklist LTV

- I exported orders for a 90-day group
- I calculated repeat rate
- I calculated 90-day value
- I wrote my max cost per first order
  :::

::: assignment note My customer value
Write your repeat rate, 90-day value and max cost per first order.
:::
