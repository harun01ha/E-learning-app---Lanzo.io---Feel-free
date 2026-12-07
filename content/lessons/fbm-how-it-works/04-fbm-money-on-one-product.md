---
slug: fbm-money-on-one-product
title: "The money on one product: your FBM profit sheet"
summary: Add an FBM tab to your profit sheet, work through one example product, and compare it with FBA to see when shipping yourself really pays.
outcome: Your profit sheet shows the profit, margin and return on one example FBM product, next to the FBA result for the same product.
estMinutes: 40
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Product, landed cost, shipping label, packaging, time, ads and problem figures are example numbers made up to show the method; real labels come from Buy Shipping or carrier quotes. Referral 15% from sell.amazon.com/pricing. Higher ad cost without the Prime badge is an assumption in line with SellerSprite's 2026 example ($3.00 FBA vs $4.50 FBM ads per unit). Heavy-item comparison quoted from SellerSprite's example (35 lb, $89.99: FBA fees $50+ vs about $34 self-shipped). Margin and ROI guidelines as in the FBA route. Checked 2026-11-06.  Steps added 2026-11-17; Seller Central and Amazon calculator screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "SellerSprite: Amazon FBA vs FBM (2026)",
      url: "https://www.sellersprite.com/en/blog/amazon-fba-vs-fbm-2026",
      note: "FBA vs FBM cost examples, ad cost without Prime",
    }
  - {
      label: "Amazon: Selling plans and referral fees",
      url: "https://sell.amazon.com/pricing",
      note: Referral fee,
    }
---

::: why
FBM is right for some products and wrong for others, and the only way to know is the numbers. This sheet is the tool you'll use to accept or reject every product idea in the "Find an FBM-friendly product" phase.
:::

## Two words you need

- **Landed cost:** what one unit costs by the time it reaches your home or warehouse: factory price plus freight, import duty and inspection, divided by the number of units.
- **Return on investment (ROI):** profit ÷ landed cost. How hard each dollar of stock works.

## Add an FBM tab

Open the profit sheet from the "The money in plain numbers" phase and add a tab called "FBM":

| Column               | What goes in it                                          |
| -------------------- | -------------------------------------------------------- |
| A. Product           | Name and size                                            |
| B. Price             | What the buyer pays, shipping included                   |
| C. Landed cost       | Factory + freight + duty + inspection, per unit          |
| D. Referral fee      | Category % × B (at least $0.30)                          |
| E. Shipping label    | From Buy Shipping or a carrier quote, for a typical zone |
| F. Packaging         | Mailer or box, tape, filler, label                       |
| G. Your time         | Minutes per order × your hourly rate ÷ 60                |
| H. Ads per unit      | Your ad budget ÷ units you expect to sell                |
| I. Problem allowance | A share of B for returns, return labels and damage       |
| J. Total costs       | C + D + E + F + G + H + I                                |
| K. Profit            | B − J                                                    |
| L. Margin            | K ÷ B                                                    |
| M. ROI               | K ÷ C                                                    |

## Example 1: a small, light product

**Every number about the product is an example**, made up to show the method. The product: reusable silicone food bags, $24.99 with free shipping, 12 oz in a 10 × 8 × 2 inch box.

| Item                                    | Example    |
| --------------------------------------- | ---------- |
| Price (B)                               | $24.99     |
| Landed cost (C)                         | $4.20      |
| Referral fee (D): 15% × 24.99           | $3.75      |
| Shipping label (E)                      | $6.50      |
| Packaging (F)                           | $0.40      |
| Your time (G): 5 minutes at $15 an hour | $1.25      |
| Ads per unit (H): higher without Prime  | $4.50      |
| Problem allowance (I): 4% × 24.99       | $1.00      |
| **Total costs (J)**                     | **$21.60** |
| **Profit (K)**                          | **$3.39**  |
| **Margin (L)**                          | **14%**    |
| **ROI (M)**                             | **81%**    |

The same product with FBA (from the FBA route's example) made **$7.58, a 30% margin**. For a small, light product that sells often, FBA usually wins: Amazon ships cheaper than you can, and the Prime badge lowers ad costs.

::: diagram split Where a $24.99 sale goes (FBM, small product)

- Landed cost :: $4.20
- Referral fee :: $3.75
- Shipping label :: $6.50
- Packaging :: $0.40
- Your time :: $1.25
- Ads :: $4.50
- Problem allowance :: $1.00
  = Your profit :: $3.39
  Caption: 14% margin. The same product with FBA left $7.58: small, light products usually do better with FBA.
  :::

## Example 2: a heavy product

FBM starts to win as products get heavy or bulky, because Amazon's fulfilment fees climb fast with weight. In one 2026 example from SellerSprite, a 35 lb product selling at $89.99 had FBA fees of over $50 a unit, against about $34 to ship it yourself. That gap is the profit.

Run your own: put your product in both the FBA and FBM tabs. Use Amazon's **Revenue Calculator** for the FBA fee and a real label price for FBM.

::: diagram compare Heavy products are where FBM wins
A: FBA
B: FBM

- Small, light, sells often :: Usually wins | Usually costs more
- A 35 lb product at $89.99 :: Over $50 in fees a unit | About $34 to ship it yourself
  Caption: One 2026 example from SellerSprite. Run your own product through both tabs.
  :::

## Our guidelines for a first product

The same as the FBA route: **margin of at least 20%** after ads, **ROI of at least 100%**, and a price between about **$15 and $50**. These are this course's guidelines, not Amazon rules. Example 1 fails them with FBM, which is exactly what the sheet is for.

## Do it, step by step

::: step 1. Build the headers
In your profit sheet add a tab named "FBM". In row 1, cells A1 to M1, type the 13 column names from the table (Product, Price, Landed cost, Referral fee, Shipping label, Packaging, Your time, Ads per unit, Problem allowance, Total costs, Profit, Margin, ROI).

**You know it worked when** all 13 names sit in A1 to M1, one per cell.
:::

::: step 2. Type example 1 into row 2
Type the inputs: A2 `Silicone food bags`, B2 `24.99`, C2 `4.20`, E2 `6.50`, F2 `0.40`, H2 `4.50`. Then type the formulas:

- D2: `=MAX(0.3,0.15*B2)`
- G2: `=5*15/60`
- I2: `=0.04*B2`
- J2: `=C2+D2+E2+F2+G2+H2+I2`
- K2: `=B2-J2`
- L2: `=K2/B2` (format as a percentage)
- M2: `=K2/C2` (format as a percentage)

**You know it worked when** J2 shows about 21.60, K2 about 3.39, L2 14% and M2 81%.
:::

::: step 3. Add the FBA comparison
Add a row 3 with the same product under FBA: type the profit from the FBA route's example ($7.58) in K3 and 30% in L3, and label A3 "Same product, FBA". Look at the two margins side by side.

**You know it worked when** you can say which is better for this product and by how many percentage points.
:::

::: step 4. Run your own heavy product
In row 5 put a heavier product idea (about 10 lb). Get the FBA fee from Amazon's Revenue Calculator (the quick win lesson shows where) and a real label quote for FBM (a carrier's online rate calculator works). Fill the same columns for the FBM row, and write the FBA profit in a second row.

**You know it worked when** both rows have a profit number and you know which is higher.
:::

::: step 5. Check the guidelines
In N1 type "Passes?" and in N2 type `=IF(AND(L2>=0.2,M2>=1,B2>=15,B2<=50),"Yes","No")`. Copy it down to your other rows.

**You know it worked when** example 1 shows "No" and you can say which of the three limits it fails (margin and ROI).
:::

## If something goes wrong

- **Your margin shows as 0.136 and not 14%.** Select the cell and use the percent format button.
- **ROI is huge or an error.** Check that landed cost is in C and not zero.
- **Your heavy product loses money in both tabs.** That's useful: reject it and try a different one.

::: callout tip
Weigh and measure the **packed** parcel, mailer and all. A smaller mailer that avoids dimensional weight can save more than any discount you'll negotiate.
:::

::: callout mistake
Don't use the cheapest label price you can find for the closest zone. Use a typical, farther zone, because buyers are spread across the country.
:::

::: check Why does the FBM sheet have a "your time" column?

- [ ] It's optional decoration :: Your time is a real cost.
- [x] Packing every order takes your time, which has a value :: Right. Minutes per order × your hourly rate.
      :::

::: check Why are ads per unit often higher with FBM?

- [x] Without the Prime badge, it can take more ads to win the sale :: Right. That's why the example uses a higher ad cost.
- [ ] Amazon charges FBM sellers more per click :: The click price isn't different for FBM.
      :::

::: checklist My FBM profit sheet

- My FBM tab has all 13 columns
- I copied example 1 and got $3.39 profit and a 14% margin
- I compared it with the FBA result for the same product
- I know why heavy products often suit FBM better
- I put a value on my own time
  :::

::: assignment note My example in numbers
Pick a heavier product idea (for example around 10 lb). Put it in both tabs: the FBA fee from Amazon's Revenue Calculator, and a real label price for FBM. Write both profits. Which one wins, and by how much?
:::
