---
slug: how-money-moves
title: How money moves, and when you get paid
summary: Follow one order from the customer's card to your bank, and see why you need cash before you earn it.
outcome: You can draw the money flow for one order and know your cash gap.
estMinutes: 25
difficulty: easy
estCostText: Free
accessTier: free
reviewDueAt: 2027-04-26
verifyNotes: "Payout timing differs by payment provider and country; students check their own provider's payout schedule. Steps added 2026-11-17; example amounts are invented."
sources:
  - { label: Original lesson, note: Written for this course }
---

::: why
New sellers are often surprised that they run out of cash while sales are coming in. It happens because you pay for ads and suppliers before your payment provider pays you. Seeing the flow now prevents that shock.
:::

## One order, step by step

::: step 1. You pay for ads
Ad platforms charge your card as you spend, usually every few days or when you reach a billing limit. This money leaves **before** anyone buys.
:::

::: step 2. The customer pays
The customer pays the full price on your store. The money goes to your **payment provider** (for example Shopify Payments or PayPal), not straight to your bank.
:::

::: step 3. The provider takes its fee
A percentage plus a small fixed amount per order. Selling to another country often costs extra.
:::

::: step 4. You pay the supplier
You pay the product and shipping cost straight away, from your own card or balance, so the order can ship.
:::

::: step 5. The provider pays you out
After a few business days, the provider sends the money to your bank. New accounts can have longer waits or money held back as a safety reserve.
:::

::: step 6. Some money comes back out
Refunds, returns and **chargebacks** (when a customer asks their bank to reverse a payment) come out of your balance, sometimes weeks later.
:::

::: image ecommerce-foundations-02-d.png
Money out (orange) happens before the payout (green). The dashed box is your cash gap.
:::

## Your cash gap

For a while, money goes out (ads, supplier) before money comes in (payouts). That difference is your **cash gap**. If sales grow quickly, the gap grows too. This is why your budget has to cover spending for several days ahead, not just one order.

::: diagram compare One $40 order in your bank account
A: Money out
B: Money in

- Day 0: ads :: $12 | -
- Day 1: supplier :: $18 | -
- Day 4: payout :: - | $38.54
- Lowest balance :: -$30 (your cash gap) | -
  Caption: From the sheet you build below. For 10 orders in the same days, the gap is about $300.
  :::

::: callout warning
A chargeback costs you the sale **and** usually a fee from the payment provider. Too many of them can get your payment account closed. Clear product pages, honest delivery times and fast replies are the best protection, and later lessons cover them.
:::

::: callout tip
Use a separate bank card for the business from day one. It makes your numbers, your taxes and your stress much easier to handle.
:::

::: check Why can a store run out of cash while sales are coming in?

- [ ] Customers pay late :: Customers pay when they order.
- [x] Ads and suppliers are paid before the payment provider pays you out :: Right. That gap is your cash gap, and it grows when sales grow.
      :::

::: check What does a chargeback cost you?

- [ ] Nothing, the bank pays :: The money comes out of your balance.
- [x] The sale, and usually a fee too :: Right. Too many can get your payment account closed.
      :::

## Do it, step by step

::: step 1. Build the flow in a sheet
Open Google Sheets or Excel and type these headers in row 1: Step, Day, Money out, Money in, Balance. This tracks what happens in your own bank account for one $40 order. Fill three rows: "Ads" on day 0 with $12 out; "Supplier" on day 1 with $18 out; "Payout" on day 4 with money in of `=40-(40*0.029+0.3)`, which is $38.54 (the provider keeps its fee of $1.46 and pays you the rest).

**You know it worked when** you have three rows with a day and an amount each.
:::

::: step 2. Add the balance formulas
In E2 type `=D2-C2`. In E3 type `=E2+D3-C3` and copy that formula down to row 4. (Leave the empty cells in the Money out and Money in columns as 0.)

**You know it worked when** the Balance column reads -12, then -30, then 8.54.
:::

::: step 3. Find your cash gap
Look at the lowest number in the Balance column: $30 below zero on day 1. That is the most money you have out at once for this order, before the payout arrives. Write it under the table: "My cash gap for one order is $___".

**You know it worked when** you wrote a number. For 10 orders in the same days, multiply it by 10: a $300 cash gap shows what scaling does.
:::

::: step 4. Look up your own payout schedule
If you already have a payment provider (Shopify Payments, PayPal), open its payout settings and find how many days it takes. If not, write "to check when I open it". Replace day 4 with your real number later.

**You know it worked when** your sheet has a real payout day or a note to check it.
:::

## If something goes wrong

- **The balance never goes negative.** You may have left the ads or the supplier out. Add them on days 0 and 1.
- **A formula shows an error.** Check each formula starts with `=` and that cells D and C hold numbers, not text.

::: assignment note Draw the flow
On paper or in a note, draw the six steps above for one imaginary order of $40. Mark which steps take money out and which put money in, and roughly on which day each happens. Write down one sentence on where your cash gap is.
:::
