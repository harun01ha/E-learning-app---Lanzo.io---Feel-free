---
slug: fba-money-on-one-product
title: "The money on one product: landed cost, Amazon fees, ads and your profit"
summary: Add an FBA tab to your profit sheet and work through one example product line by line.
outcome: Your profit sheet shows the profit, margin and return on one example FBA product after every fee.
estMinutes: 40
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Fee rates checked 2026-11-06 as in the fee lesson: 15% Home and Kitchen referral (sell.amazon.com/pricing); large standard 16 to 20 oz, $10 to $50, $5.22 including the 3.5% surcharge (FBA Essentials copy of the 2026 rate card); storage $0.78 per cubic foot January to September; minimal split placement fee range from AMZ Prep. Product cost, freight, ad cost and price are example figures. Targets (20% margin, 100% return) are our guidelines, in line with Brand Builder University's checklist. Steps added 2026-11-17; formulas checked by hand against the worked example (profit 7.58, margin 30%, ROI 180%)."
sources:
  - {
      label: "Amazon: Selling plans and referral fees",
      url: "https://sell.amazon.com/pricing",
      note: Referral fee by category,
    }
  - {
      label: "FBA Essentials: 2026 FBA fulfilment fee chart",
      url: "https://fbaessentials.com/fees/fulfillment",
      note: Third-party copy of the rate card; confirm in Seller Central,
    }
  - {
      label: "Brand Builder University: Amazon FBA checklist",
      url: "https://www.brandbuilderuni.com/blog/amazon-fba-checklist",
      note: "Suggests 20%+ net margin and 100%+ return on investment",
    }
---

::: why
A product that sells for $25 and costs $4 to make looks like a great deal. After Amazon's fees, shipping and ads it can leave $5, or less. This sheet is the tool you'll use to accept or reject every product idea in the "Find a product" phase, so it's worth getting right once.
:::

## Two words you need

- **Landed cost:** what one unit costs you by the time it arrives at Amazon. That's the factory price plus freight, import duty and any inspection, divided by the number of units.
- **Return on investment (ROI):** profit ÷ landed cost. It tells you how hard each dollar of stock works.

## Add an FBA tab to your profit sheet

Open the profit sheet from the "The money in plain numbers" phase and add a tab called "FBA". One row per product, with these columns:

| Column               | What goes in it                                                  |
| -------------------- | ---------------------------------------------------------------- |
| A. Product           | Name and size                                                    |
| B. Price             | What the buyer pays                                              |
| C. Landed cost       | Factory price + freight + duty + inspection, per unit            |
| D. Referral fee      | Category % × B (at least $0.30)                                  |
| E. Fulfilment fee    | From the Revenue Calculator                                      |
| F. Inbound placement | Per unit, from your shipping choice                              |
| G. Storage           | Cubic feet per unit × monthly rate × months you expect it to sit |
| H. Ads per unit      | Your ad budget ÷ units you expect to sell                        |
| I. Problem allowance | A small share of B for returns and damaged units                 |
| J. Total costs       | C + D + E + F + G + H + I                                        |
| K. Profit            | B − J                                                            |
| L. Margin            | K ÷ B                                                            |
| M. ROI               | K ÷ C                                                            |

## A worked example

**Every number about the product is an example**, made up to show the method. The Amazon fee rates are the 2026 rates from the fee lesson.

The product: a set of reusable silicone food bags. Price $24.99. It weighs 12 oz in its box, and the box is 10 × 8 × 2 inches.

**First, the size tier.** The shortest side (2 inches) is more than 0.75 inches, so it's **large standard**, not small standard. Large standard uses dimensional weight: 10 × 8 × 2 ÷ 139 = 1.15 lb, about 18.4 oz. That's more than the real 12 oz, so Amazon charges as if it weighs 18.4 oz.

| Item                                                    | Example    |
| ------------------------------------------------------- | ---------- |
| Price (B)                                               | $24.99     |
| Landed cost (C): $2.80 factory + $1.40 freight and duty | $4.20      |
| Referral fee (D): 15% × 24.99                           | $3.75      |
| Fulfilment fee (E): large standard, 16 to 20 oz         | $5.22      |
| Inbound placement (F): one location                     | $0.35      |
| Storage (G): 0.093 cu ft × $0.78 × 2 months             | $0.14      |
| Ads per unit (H)                                        | $3.00      |
| Problem allowance (I): 3% × 24.99                       | $0.75      |
| **Total costs (J)**                                     | **$17.41** |
| **Profit (K)**                                          | **$7.58**  |
| **Margin (L)**                                          | **30%**    |
| **ROI (M)**                                             | **180%**   |

About $7.50 a unit after ads. Without ads it would be $10.58, but almost no new product sells on Amazon without some advertising at first.

::: callout tip
Look at what dimensional weight did: if the box were 1 inch thinner (10 × 8 × 1), the dimensional weight would drop to about 9 oz. Amazon would then charge on the real 12 oz: $4.35 instead of $5.22, saving $0.87 on every unit. **Smaller packaging is one of the easiest ways to raise FBA profit.**
:::

::: image fba-how-it-works-05-d.png
The worked example as a picture: where each part of the $24.99 price goes. Example numbers.
:::

## Do it, step by step

::: tool Sellerboard
Tracks your real Amazon profit after fees and ads, once you sell.
:::

::: step 1. Make the tab and headers
In your profit sheet add a tab "FBA". In row 1 type the 13 headers A to M from the table above.

**You know it worked when** A1 to M1 hold the headers in order.
:::

::: step 2. Type the example in row 2
Type A2 "Silicone food bags", B2 24.99, C2 `=2.8+1.4`, E2 5.22, F2 0.35, G2 0.14, H2 3.

**You know it worked when** row 2 shows those values.
:::

::: step 3. Add the formulas
Type D2 `=ROUND(0.15*B2,2)`, I2 `=ROUND(0.03*B2,2)`, J2 `=C2+D2+E2+F2+G2+H2+I2`, K2 `=B2-J2`, L2 `=K2/B2`, M2 `=K2/C2`. Format L2 and M2 as percentages.

**You know it worked when** J2 is 17.41, K2 is 7.58, L2 is about 30% and M2 is 180%.
:::

::: step 4. Test the box size
Copy row 2 to row 3. Change E3 to 4.35 (the fee if the box is 1 inch thinner). See the new profit.

**You know it worked when** K3 is about $0.87 higher than K2.
:::

::: step 5. Put in a real product
Copy row 2 to row 4. Take a product from the quick win, get its fees from the Revenue Calculator, guess the landed cost at about a quarter of the price, and replace the numbers. Check it against the guidelines: margin 20% or more, ROI 100% or more, price $15 to $50.

**You know it worked when** you see whether your product passes the three guidelines.
:::

## If something goes wrong

- **Your totals differ by a few cents.** Rounding. Check you used the formulas as shown.
- **The margin is below 20%.** Lower the landed cost, raise the price, or pick a smaller box before you drop the idea.

## Don't forget the monthly plan

The Professional plan is $39.99 a month whatever you sell. At 100 sales a month that's $0.40 a unit; at 20 sales it's $2.00 a unit. Add a line below your table for it.

## Our guidelines for a first product

- **Margin of at least 20%** after ads.
- **ROI of at least 100%**: every $1 of stock brings back at least $1 of profit.
- **Price between about $15 and $50.** Below $15, fees eat most of the price. Above $50, the stock costs more to buy and returns hurt more.

These are this course's guidelines, not Amazon rules. A product can work outside them, but it's riskier for a first try.

::: callout mistake
Don't leave out ads or the problem allowance to make the numbers look better. Your sheet is there to protect you, not to please you.
:::

::: check What is "landed cost"?

- [ ] Only the factory price :: That leaves out freight, duty and inspection.
- [x] What one unit costs you by the time it arrives at Amazon :: Right. Factory price plus freight, duty and inspection, per unit.
      :::

::: check How do you work out ROI?

- [ ] Price ÷ landed cost :: Price isn't profit.
- [x] Profit ÷ landed cost :: Right. It shows how hard each dollar of stock works.
      :::

::: checklist My FBA profit sheet

- My FBA tab has all 13 columns
- I copied the example and got $7.58 profit and 30% margin
- I know why the example is large standard, not small standard
- I added a line for the monthly plan fee
- I tried a smaller box and saw the fee change
  :::

::: assignment note My example in numbers
Change two numbers in the example (for example the price and the box size) and write down the new profit, margin and ROI. Which change made the biggest difference?
:::
