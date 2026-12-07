---
slug: fbm-what-it-costs-to-start
title: "What it costs to start: a first FBM budget and your stop rule"
summary: Build a start budget for FBM, from samples to shipping supplies and launch ads, add a buffer, and set the stop rule that protects your money.
outcome: You have a written FBM start budget, a buffer and a maximum you won't go past, compared with the money you can afford to lose.
estMinutes: 35
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Checked 2026-11-06. Professional plan $39.99 a month (sell.amazon.com/pricing). USPTO base trademark application $350 per class; GS1 US single GTIN $30 with no renewal (as in the FBA route). Product, freight, sample, inspection, photo, supplies and ad figures are examples. FBM removes FBA-only costs (inbound placement, prep, storage at Amazon). New seller incentives listed on sell.amazon.com/incentives may not all apply to seller-fulfilled offers; told to check.  Steps added 2026-11-17; Seller Central and Amazon calculator screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon: Selling plans and fees",
      url: "https://sell.amazon.com/pricing",
      note: Professional plan price,
    }
  - {
      label: "Amazon: New Seller Incentives",
      url: "https://sell.amazon.com/incentives",
      note: Credits and their conditions,
    }
---

::: why
Most people who run out of money didn't overspend on stock. They forgot the small costs around it, or kept spending after a test clearly wasn't working. A written budget with a hard maximum stops both.
:::

## The example budget

The same example product as the last lesson, a first order of 400 units. **All product, freight, service and supply prices are examples**; Amazon, USPTO and GS1 prices are real 2026 prices.

| Item                                     | Example cost     | Notes                                                                                        |
| ---------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------- |
| Samples from 3 suppliers                 | $150             | About $50 each with express shipping                                                         |
| First order: 400 units × $2.80           | $1,120           | Many factories accept 300 to 500 units for a first order                                     |
| Freight and import duty to you           | $560             | Depends on size, air or sea, and tariffs (the "Get your stock in and set up shipping" phase) |
| Quality inspection                       | $300             | A check at the factory before you pay the balance                                            |
| Barcode (one GS1 US GTIN)                | $30              | One-time, no renewal                                                                         |
| Product photos                           | $200             | Or less if you learn to shoot your own                                                       |
| Packaging and label design               | $100             | Can be $0 with free tools                                                                    |
| Trademark application (USPTO, one class) | $350             | Needed for Brand Registry                                                                    |
| Professional plan, 3 months              | $120             | $39.99 a month                                                                               |
| Shipping supplies for 100 orders         | $60              | Mailers, tape, label paper                                                                   |
| Shelving and a postal scale              | $100             | Skip what you already own                                                                    |
| Launch ads                               | $750             | A little more than with FBA, because there's no Prime badge                                  |
| **Subtotal**                             | **$3,840**       |                                                                                              |
| Buffer, 10%                              | $384             | For surprises: a second sample, a price rise, a damaged parcel                               |
| **Total**                                | **about $4,225** |                                                                                              |

Shipping labels aren't in the budget because each one is paid from the sale it ships. Keep at least a month of labels' worth of cash in your account anyway.

::: diagram split A first FBM budget: about $4,225

- Stock: 400 units :: $1,120
- Freight and duty :: $560
- Launch ads :: $750
- Trademark (USPTO) :: $350
- Quality inspection :: $300
- Photos, packaging, barcode :: $330
- Samples :: $150
- Plan, 3 months :: $120
- Shipping supplies, shelves, scale :: $160
- Buffer, 10% :: $384
  Caption: The example table above. Launch ads are higher than with FBA because there's no Prime badge.
  :::

## Do it, step by step

::: step 1. Copy the table
Open your sheet and add a tab named "Start budget". In A1 to C1 type: Item, Example cost, My cost. Copy the 12 item names from the table into A2 to A13 and the example costs into B2 to B13 (numbers only, no dollar signs).

**You know it worked when** 12 rows are filled and B column holds numbers.
:::

::: step 2. Add the totals with formulas
In A14 type "Subtotal" and in B14 `=SUM(B2:B13)`. In A15 type "Buffer 10%" and in B15 `=ROUND(B14*0.1,0)`. In A16 type "Total" and in B16 `=B14+B15`. Do the same in column C for your own numbers.

**You know it worked when** B14 shows 3,840, B15 shows 384 and B16 shows 4,224 (the lesson rounds to about $4,225).
:::

::: step 3. Put in your own prices
Over the next lessons, replace the example prices in column C with real quotes. For now type a first guess for each line, and write "guess" or "quote" in column D so you can see what is still a guess. Type 0 for anything you already own.

**You know it worked when** every row in column C has a number and column D says "guess" or "quote".
:::

::: step 4. Write your limit and compare
In A18 type "Money I can afford to lose" and put your number in B18. In A19 type "Enough?" and in B19 `=IF(C16<=B18,"Yes","No")`.

**You know it worked when** B19 shows Yes or No. If it shows No, change the product, the unit count or your plan before you spend.
:::

::: step 5. Write the stop rule
Under the table write two lines: "Maximum: " and the number from C16, and "Check-in point: after my launch ads are spent". Save the sheet.

**You know it worked when** both lines are written in the tab and you could show them to a friend.
:::

## If something goes wrong

- **The total is far above what you can afford.** Reduce units to the factory minimum, pick a cheaper product, or save for longer. Don't use credit to fill the gap.
- **You can't price a line yet.** Leave the example number and mark it "guess". A guess in the sheet is better than a blank.
- **SUM shows 0.** Your numbers may be stored as text. Retype them without symbols.

::: callout tip
Compared with FBA you skip Amazon's inbound placement, prep and storage costs, but you pay for supplies and probably more ads. For a small, light product the start budgets end up close. The real difference is in the profit per unit, which you calculated in the last lesson.
:::

## Credits

Amazon's New Seller Incentives offer credits with time limits, such as ad credits and a Vine credit once you're in Brand Registry. Some are tied to FBA, so check which ones apply to a seller-fulfilled offer before you count on them. Treat them as a bonus, never as part of the budget.

## Build your own budget

1. Copy the table into a tab called "Start budget".
2. Replace each example price with your own as you get quotes in the phases from "Find a supplier" to "Get your stock in and set up shipping".
3. Keep the 10% buffer. Always.
4. Write the money you can afford to lose under the total: an amount that would not touch your rent, bills or savings if it were gone.

::: callout warning
If your total is **more** than the money you can afford to lose, don't start yet. Order fewer units (not below what the factory accepts), pick a cheaper product, or save for longer. Don't fill the gap with credit.
:::

## Your stop rule

Before you spend anything, write down two numbers:

- **Your maximum.** The most you'll spend on this first product, including fixes and reorders. Our guideline: your total budget plus the buffer, no more.
- **Your check-in point.** After your launch ads are spent (the "Launch your product" phase), you decide: keep, change or stop. No more stock or ads before that.

::: callout mistake
Don't order 2,000 units to get a lower unit price. With FBM they'll all be in your home. Order small, prove it sells, then order more.
:::

::: check Which costs does an FBM budget add that FBA doesn't?

- [ ] A trademark and a barcode :: Both routes need those.
- [x] Shipping supplies, shelving and a scale :: Right. And a bit more for launch ads without Prime.
      :::

::: check Your test clearly isn't working. What does the budget's hard maximum do?

- [ ] Nothing, you keep going until it works :: That's how people run out of money.
- [x] It tells you when to stop spending :: Right. A written budget with a hard maximum protects you.
      :::

::: checklist My start budget

- My "Start budget" tab has every line, including the 10% buffer
- I wrote the money I can afford to lose under the total
- My total is less than that money, or I've decided not to start yet
- I wrote my maximum and my check-in point
  :::

::: assignment note My budget and stop rule
Write your budget total, the money you can afford to lose, your maximum and your check-in point. Then write your decision: go, or not yet.
:::
