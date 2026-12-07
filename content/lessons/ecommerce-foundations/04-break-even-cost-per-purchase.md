---
slug: break-even-cost-per-purchase
title: Your break-even cost per purchase
summary: Find the most you can pay in ads for one sale before you start losing money.
outcome: You know the break-even cost per purchase and break-even ROAS for your sample product.
estMinutes: 12
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-04-26
sources:
  - { label: Original lesson, note: Written for this course }
---

::: why
When you run ads, the platform will tell you what each sale cost you. That number means nothing unless you know your limit in advance. This lesson gives you the limit.
:::

## Two numbers you will use every day

**Cost per purchase** is how much you spent on ads for each sale. If you spent $100 and got 4 sales, your cost per purchase is $25.

**Break-even cost per purchase** is the most you can pay for one sale and still not lose money. It equals your **profit before ads** from the profit sheet.

In the worked example from the last lesson, profit before ads was $21.03. So:

- Pay $15 per sale in ads: you keep about $6 per sale.
- Pay $21 per sale: you roughly break even.
- Pay $30 per sale: you lose about $9 on every sale.

::: diagram compare $21.03 profit before ads: what ads can cost
A: You pay per sale in ads
B: What each sale leaves you

- Cheap sales :: $15 | about +$6
- Break-even :: $21 | about $0
- Expensive sales :: $30 | about -$9
  :::

## ROAS, the other way to say it

Ad platforms often show **ROAS** (return on ad spend): revenue ÷ ad spend. A ROAS of 2 means every $1 of ads brought $2 of sales.

Your **break-even ROAS** = selling price ÷ profit before ads.

Example: $39.99 ÷ $21.03 ≈ **1.9**. Below 1.9 you lose money; above it you make some.

::: callout tip
Lower margins need much higher ROAS. A product with $8 profit before ads on a $40 price needs a ROAS of 5 just to break even, which is very hard. This is why a healthy margin matters more than a "cool" product.
:::

## Add a target, not just break-even

Breaking even pays for nothing: not your time, not the failed tests. Set a **target cost per purchase** below break-even. Many sellers aim to keep a part of the profit before ads, for example a third. In the example, that would be a target of about $14 per sale. Pick your own and write it down.

## Add them to your sheet

You need your profit sheet from the last lesson, and five minutes.

::: step 1. Add three columns

1. Open your profit sheet.
2. In row 1, type three new names: **N1** Break-even cost per purchase, **O1** Break-even ROAS, **P1** Target cost per purchase.

**You know it worked when** row 1 has 16 column names.
:::

::: step 2. Add the three formulas
In the example row (row 2), click each cell, type the formula and press Enter.

| Cell | Formula   | What it does                                           |
| ---- | --------- | ------------------------------------------------------ |
| N2   | `=L2`     | The most you can pay in ads for one sale               |
| O2   | `=B2/L2`  | The ROAS at which you neither win nor lose             |
| P2   | `=L2*2/3` | Your target: you keep a third of the profit before ads |

If you chose a different target than "keep a third", change the formula in P2. To keep half, type `=L2/2`.

**You know it worked when** N2 shows **21.03**, O2 shows about **1.9** and P2 shows about **14.02**.
:::

::: step 3. Copy them to your own product

1. Select N2, O2 and P2 and copy them.
2. Paste them into the same columns of row 3, the product you added in the last lesson.
3. Read the three numbers, and say them as sentences: "I can pay up to $… for a sale. Below a ROAS of … I lose money. I aim to pay $… or less."

**You know it worked when** you can say those three sentences for your own product.
:::

## If something goes wrong

- **O2 shows an error.** L2 is empty or zero. Fix the profit before ads first.
- **Your break-even ROAS is above 3.** The margin is thin. That product is hard to make work with ads; keep it in mind when you choose a product.
- **Your break-even cost per purchase is under $10.** Very few stores get a sale that cheaply. Look for a higher price, a bundle or a different product.

::: callout warning
Your first days of ads usually cost more per sale than later, while the platform learns. Don't panic on day one, and don't ignore it on day ten. A later phase gives you clear stop rules.
:::

::: check Your profit before ads is $20. Ads cost you $25 per sale. What happens?

- [ ] You make $5 a sale :: You pay more for the sale than it earns.
- [x] You lose about $5 on every sale :: Right. Your break-even cost per purchase is $20.
      :::

::: check Why set a target cost per purchase below break-even?

- [ ] To get more sales :: It doesn't change sales.
- [x] Because breaking even pays for nothing: not your time, not failed tests :: Right. Many sellers aim to keep about a third of profit before ads.
      :::

::: checklist Break-even

- I added "Break-even cost per purchase" (= profit before ads) to my sheet
- I added "Break-even ROAS" (= price ÷ profit before ads)
- I chose my target cost per purchase
  :::

::: assignment note Your three numbers
For the product row you added in the last lesson, write its break-even cost per purchase, its break-even ROAS and your target cost per purchase.
:::
