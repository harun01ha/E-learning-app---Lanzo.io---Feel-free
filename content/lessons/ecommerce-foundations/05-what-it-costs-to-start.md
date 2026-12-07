---
slug: what-it-costs-to-start
title: "What it costs to start: US and EU examples"
summary: A cost breakdown for a first dropshipping test, with checked platform prices and clearly marked example figures.
outcome: You have your own start-up cost sheet with a total.
estMinutes: 35
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-01-26
verifyNotes: "Shopify plan prices, trial and card rates checked on shopify.com/pricing (US page, USD) on 2026-10-26. Shopify Payments country list checked on Shopify's help center on 2026-10-26. Domain, sample, app and licence costs are example figures, not checked prices. Review often; prices change. Steps added 2026-11-17; formulas checked by hand against the worked example."
sources:
  - {
      label: Shopify pricing,
      url: "https://www.shopify.com/pricing",
      note: "Plan prices, trial offer and card rates (US page)",
    }
  - {
      label: "Shopify Help Center: Shopify Payments supported countries",
      url: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
      note: Countries where Shopify Payments is available,
    }
---

::: why
"You only need $100 to start" is one of the most common lines in online business ads. It's rarely true once you add everything up. Here you build your own honest number, so the budget you set later, in "Your money plan", matches reality.
:::

## What is checked and what is an example

- **Checked:** Shopify's prices below come from Shopify's US pricing page on 26 October 2026, in US dollars. Prices can differ in your country, so check the page yourself before you buy.
- **Examples:** Domain, sample, app, licence and ad amounts are **example figures** to show the method. Replace them with real quotes. Each later lesson shows you how to get the real price.

## Shopify plans (checked 26 Oct 2026, US page)

| Plan     | Monthly billing | Yearly billing (per month) | Online card rate (Shopify Payments) |
| -------- | --------------- | -------------------------- | ----------------------------------- |
| Basic    | $39             | $29                        | 2.9% + 30¢                          |
| Grow     | $105            | $79                        | 2.7% + 30¢                          |
| Advanced | $399            | $299                       | 2.5% + 30¢                          |

At the time of checking, Shopify's pricing page offered **3 days free, then $1 a month for 3 months**. Check which plans the offer covers when you sign up. International cards add 1% to the card rate. For a first test, the Basic plan is enough.

## The cost categories

| Category        | Paid when         | How to find the real number                                                                                                                                            |
| --------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Store plan      | Monthly           | Shopify pricing page, in your country                                                                                                                                  |
| Domain          | Yearly            | The "Brand name and domain" lesson                                                                                                                                     |
| Sample product  | Once per product  | The "Order and check a sample" lesson, from your supplier                                                                                                              |
| Apps            | Monthly           | The "Apps: what you need and what you don't" lesson (many have free plans)                                                                                             |
| Business set-up | Once, then yearly | The lessons "Selling to the US: sales tax, delivery promises and imports" and "Selling to the EU: VAT, the right to cancel and product safety", and a local accountant |
| Ad test budget  | During the test   | The "Budget and stop rules before you spend" lesson, your own choice                                                                                                   |
| Safety buffer   | Kept aside        | About 20% of everything above, to cover surprises                                                                                                                      |

## Worked example: a first test of about three months

All non-Shopify numbers are **example figures**.

| Item                                   | Amount   | Note                                                                                 |
| -------------------------------------- | -------- | ------------------------------------------------------------------------------------ |
| Shopify Basic, first 3 months          | $3       | $1 a month offer, if it covers your plan (checked)                                   |
| Shopify Basic, month 4 if you continue | $39      | Monthly billing (checked)                                                            |
| Domain                                 | $15      | Example figure                                                                       |
| Sample product with shipping           | $25      | Example figure                                                                       |
| Apps                                   | $0       | Example: free plans only at first                                                    |
| Ad test budget                         | $300     | Example figure; you set yours in the "Budget and stop rules before you spend" lesson |
| Safety buffer (about 20%)              | $76      | 20% of the lines above                                                               |
| **Total**                              | **$458** | Before business set-up costs                                                         |

Most of the money is the **ad test budget**, and it's the part you control. A smaller ad budget is possible, but it gives fewer results to judge the product by. A later phase shows how to test interest with free organic videos first.

::: diagram split A first 3-month test: about $458

- Shopify Basic, 3 months :: $3
- Shopify Basic, month 4 :: $39
- Domain :: $15
- Sample product :: $25
- Ad test budget :: $300
- Safety buffer :: $76
  Caption: The worked example above. The ad budget is most of it; the shop itself costs little.
  :::

## How it changes where you live

::: step If you are in the US
Business set-up can be as simple as selling under your own name, or forming a company. State fees and rules vary, so check your state's official site and ask an accountant. Shopify Payments is available in the US.
:::

::: step If you are in the EU
Most countries let you register as a sole trader before forming a company, and some have simplified schemes for small businesses. Costs and VAT rules vary by country, so check your country's official business portal. Shopify Payments is available in most EU countries, including Spain, France, Germany, Italy and the Netherlands.
:::

::: callout warning
Don't skip the safety buffer. Something always costs more than planned: a second sample, a paid app, a currency fee.
:::

::: check An ad says "you only need $100 to start". What's true?

- [ ] Yes, that's the usual cost :: Add the plan, domain, samples, apps, setup and ads, and it's rarely true.
- [x] Add up every cost category to get your honest number :: Right. Then keep about 20% extra as a safety buffer.
      :::

::: check Which Shopify plan is enough for a first test?

- [x] Basic :: Right. Check the prices in your own country before you buy.
- [ ] Advanced :: It costs much more and you don't need its features yet.
      :::

::: checklist My start-up costs

- I listed every category above with my own numbers or best guesses
- I checked the Shopify price for my country
- I added a 20% safety buffer
- My total is an amount I could lose without it hurting my rent or bills
  :::

## Do it, step by step

::: step 1. Build the cost table
In a new sheet type these headers in row 1: Item, Amount, Note. Copy the worked example lines into rows 2 to 7 in this order: Shopify first 3 months, Shopify month 4, Domain, Sample, Apps, Ad test budget. Use your own numbers where you have them, and keep the example numbers where you do not.

**You know it worked when** six rows have an item and an amount.
:::

::: step 2. Add the safety buffer and the total
In row 8 type "Safety buffer (20%)" and in B8 type `=ROUND(SUM(B2:B7)*0.2,0)`. In row 9 type "Total" and in B9 type `=SUM(B2:B8)`.

**You know it worked when** the example numbers give a buffer of $76 and a total of $458.
:::

::: step 3. Check your country's Shopify price
Open the Shopify pricing page for your country and compare the Basic plan price with what you typed. Change the amount if it differs, and write the date you checked in the Note column.

**You know it worked when** the plan lines show your own country's price and a date.
:::

::: step 4. Test it against your own limit
Write below the table: "The most I can lose without hurting my rent or bills is $___". If the total is above that, change one line, usually the ad test budget, and look at the new total.

**You know it worked when** your total is at or under your limit.
:::

## If something goes wrong

- **The total is far above your limit.** Lower the ad test budget first. A small paid test gives less proof, so plan to use free organic videos first.
- **A price is not in dollars.** Write it in your own currency and add a note. Do not mix currencies in one sum.

::: assignment note Your start-up total
Copy the worked example into your sheet, replace the example figures with your own, and write your total here. If it's bigger than your budget, write which line you will reduce. The ad test budget is usually the first to adjust.
:::
