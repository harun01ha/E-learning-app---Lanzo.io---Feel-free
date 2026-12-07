---
slug: digital-product-money
title: "How the money works: fees, refunds and honest numbers"
summary: Where each dollar of a sale goes, why low prices need many buyers, and how refunds and taxes change what you keep.
outcome: You can work out what you keep from one sale and how many sales a month your goal really needs.
estMinutes: 35
difficulty: easy
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Payhip fees checked on payhip.com on 2026-11-07 (Free 5%, Plus $29/month + 2%, Pro $99/month + 0%). Card processing of about 2.9% + $0.30 is an example; check your payment provider. All sale numbers are examples, not predictions.  Steps added 2026-11-17; Payhip, Etsy and AI chat screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - label: Payhip plans compared with Teachable and Gumroad
    url: https://payhip.com/teachable-vs-gumroad
    note: Plan prices and transaction fees, checked 2026-11-07
  - label: Payhip handles EU and UK VAT
    url: https://payhip.com/eu-vat
    note: Payhip collects, reports and pays digital EU and UK VAT
---

::: why
Videos often say "$27 times 13 sales a day is $10,000 a month". The sum is right; the reality is different. Most new products make very few sales at first. Knowing your real numbers protects your money and your motivation.
:::

## Where one sale goes (example)

You sell a guide for $27 on Payhip's free plan to a buyer in the US.

| Item                                           | Amount (example) |
| ---------------------------------------------- | ---------------- |
| Price                                          | $27.00           |
| Payhip fee (5% on the free plan)               | −$1.35           |
| Card or PayPal processing (about 2.9% + $0.30) | −$1.08           |
| **You keep**                                   | **about $24.57** |

Sales tax or VAT is added on top for some buyers. On Payhip, digital EU and UK VAT is collected and paid by Payhip, so it isn't your money and doesn't appear in your take-home amount.

::: image dp-how-it-works-03-d.png
Where one $27 sale goes on Payhip's free plan. Example numbers.
:::

## When a paid plan makes sense

Payhip's Plus plan costs $29 a month and cuts the fee to 2%. That saves 3% of sales, so it only pays for itself above roughly **$970 of sales a month** ($29 ÷ 0.03). Until then, stay on the free plan.

## The honest sales maths

Write your goal as sales per month, not per day:

- Goal: $500 a month extra
- You keep about $24.50 per sale
- You need about **21 sales a month**

Now ask the real question: _how many people need to see my product to get 21 sales?_ If 1 to 3 visitors in 100 buy (an example range, not a promise), you need roughly 700 to 2,100 visitors to your product page each month. That is why most of this route is about being found.

::: diagram flow From a money goal to visitors

- Goal :: $500 a month
- About $24.50 kept per sale
- About 21 sales a month
- 700 to 2,100 visitors :: if 1 to 3 in 100 buy (an example range)
  Caption: That's why most of this route is about being found.
  :::

## Refunds

Some buyers will ask for refunds. Plan for it:

- Set a clear refund policy before your first sale (phase 8 shows how).
- In the EU, buyers can usually cancel within 14 days unless they agreed, at checkout, to get the download straight away and lose that right (phase 2 explains this).
- A product that's clear and does what the page says gets very few refund requests.

## Do it, step by step

::: step 1. Build the sale sheet
Open a sheet and name a tab "One sale". In A1 to B1 type: Item, Amount. In A2 type "Price" and B2 `27`. In A3 "Platform fee 5%" and in B3 `=-0.05*B2`. In A4 "Card fee" and in B4 `=-(0.029*B2+0.3)`. In A5 "I keep" and in B5 `=SUM(B2:B4)`.

**You know it worked when** B5 shows about 24.57.
:::

::: step 2. Use your own price
Change B2 to a price you might charge. Write down what you keep.

**You know it worked when** you know your take-home per sale in dollars.
:::

::: step 3. Work out your sales goal
In A8 type "Goal per month" with 500 in B8. In A9 type "Sales needed" and in B9 `=ROUNDUP(B8/B5,0)`. Do it again with a goal of 100.

**You know it worked when** a goal of 500 at a price of 27 shows 21 sales, and 100 shows 5 sales.
:::

::: step 4. Work out the visitors
In A10 type "Visitors at 1 in 100" and in B10 `=B9*100`. In A11 type "Visitors at 3 in 100" and in B11 `=ROUNDUP(B9/0.03,0)`.

**You know it worked when** you see 2,100 and 700 visitors for 21 sales.
:::

::: step 5. Check the Plus plan
In A13 type "Plus plan break-even sales per month" and in B13 `=29/0.03`.

**You know it worked when** B13 shows about 967 and you can say you'll stay on the free plan until your sales reach that.
:::

## If something goes wrong

- **Your numbers look too small.** They are real. Raise the price, add a second product, or work on how people find you.
- **Fees differ on your platform.** Replace 5% and 2.9% + $0.30 with the fees your platform shows on its pricing page.

::: callout warning
Never count income before it arrives. Payment platforms can hold money for new sellers, and refunds and chargebacks come out later. Spend from money you've received, not from sales you expect.
:::

::: check You keep about $24.50 per sale and want $500 a month. How many sales a month is that?

- [ ] About 5 :: That's about $122.
- [x] About 21 :: Right. Now ask how many visitors that needs.
- [ ] About 100 :: That would be about $2,450.
      :::

::: check When does Payhip's $29 Plus plan pay for itself?

- [ ] From the first sale :: It costs more than it saves at low sales.
- [x] Above roughly $970 of sales a month :: Right. Until then, stay on the free plan.
      :::

::: checklist Before you continue

- I can calculate what I keep from one sale
- I know my monthly goal in number of sales
- I know roughly how many visitors that needs
  :::

::: assignment note Your numbers
Pick an example price for your product. Using the table above, work out what you keep per sale and how many sales a month would reach a first goal of $100, then $500.
:::
