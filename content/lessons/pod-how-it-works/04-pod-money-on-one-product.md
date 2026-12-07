---
slug: pod-money-on-one-product
title: "The money on one product: base price, shipping, Etsy fees, your profit"
summary: Add an Etsy and print-on-demand tab to your profit sheet and see what one sale really leaves you.
outcome: Your profit sheet shows the profit on one real product after every Etsy fee.
estMinutes: 40
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Etsy fees checked on Etsy's Help Center on 2026-11-06: listing $0.20, transaction 6.5% of the order total including shipping, payment processing 3% + $0.25 (US) and 4% + €0.30 (most EU countries), currency conversion 2.5%, regulatory operating fee in France, Italy and Spain (rate on a separate Etsy page). Offsite Ads 15% (12% above $10,000 a year) from Printify and Printful help centres. Product and shipping costs in the example are example figures. Steps added 2026-11-17; formulas checked by hand against the worked example."
sources:
  - {
      label: "Etsy Help: Fees and taxes for selling on Etsy",
      url: "https://help.etsy.com/hc/en-us/articles/115014483627",
      note: "Listing, transaction and currency conversion fees",
    }
  - {
      label: "Etsy Help: Payment processing fees",
      url: "https://help.etsy.com/hc/articles/115015628847",
      note: Card processing rates by country,
    }
  - {
      label: "Printify Help: Costs of selling on Etsy",
      url: "https://help.printify.com/hc/en-us/articles/23524849921169-What-are-the-costs-associated-with-selling-on-Etsy",
      note: Offsite Ads fee rates,
    }
---

::: why
On a $28 T-shirt, a handful of small fees can turn a "good price" into almost no profit. Sellers who skip this step often find out months later that their best seller was barely paying. Ten minutes with this sheet now protects every price you set later.
:::

## Add a new tab to your profit sheet

Open the profit sheet you built in the "The money in plain numbers" phase and add a tab called "Etsy POD". Make one row per product with these columns:

| Column                    | What goes in it                                            |
| ------------------------- | ---------------------------------------------------------- |
| A. Product                | Its name, for example "Cat mom tee, black, M"              |
| B. Price                  | What the buyer pays for the item                           |
| C. Shipping charged       | What you charge for shipping. 0 if you offer free shipping |
| D. Order total            | B + C                                                      |
| E. Base price             | What the print company charges to make it                  |
| F. Print company shipping | What the print company charges to ship it                  |
| G. Listing fee            | $0.20                                                      |
| H. Transaction fee        | 6.5% × D                                                   |
| I. Card fee               | US: 3% × D + $0.25. Most EU countries: 4% × D + €0.30      |
| J. Problem allowance      | A small share of B for misprints, lost parcels and refunds |
| K. Total costs            | E + F + G + H + I + J                                      |
| L. Profit                 | D − K                                                      |
| M. Margin                 | L ÷ D, as a percentage                                     |

## A worked example (US shop)

The base price, shipping and sale price are **example figures** to show the method. The Etsy fees are Etsy's real rates, checked in November 2026.

| Item                       | Example                                  |
| -------------------------- | ---------------------------------------- |
| Price (B)                  | $28.00                                   |
| Shipping charged (C)       | $0 (free shipping, built into the price) |
| Order total (D)            | $28.00                                   |
| Base price (E)             | $12.00                                   |
| Print company shipping (F) | $4.75                                    |
| Listing fee (G)            | $0.20                                    |
| Transaction fee (H)        | 6.5% × 28.00 = $1.82                     |
| Card fee (I)               | 3% × 28.00 + 0.25 = $1.09                |
| Problem allowance (J)      | 3% × 28.00 = $0.84                       |
| **Total costs (K)**        | **$20.70**                               |
| **Profit (L)**             | **$7.30**                                |
| **Margin (M)**             | **26%**                                  |

About $7 a shirt, **before** any ads and before your own time. Printful's guide suggests aiming for a margin of 20 to 50%; this example sits near the bottom of that range.

::: diagram split Where a $28 T-shirt sale goes (US shop)

- Base price :: $12.00
- Print company shipping :: $4.75
- Etsy listing fee :: $0.20
- Etsy transaction fee :: $1.82
- Card fee :: $1.09
- Problem allowance :: $0.84
  = Your profit :: $7.30
  Caption: The worked example above: a 26% margin, before any ads and your own time.
  :::

## Do it, step by step

::: step 1. Make the tab and the headers
Open your profit sheet (from "The money in plain numbers") or a new Google Sheet. Add a tab called "Etsy POD". In row 1 type the 13 headers A to M from the table above, one per cell.

**You know it worked when** cells A1 to M1 hold the headers in order.
:::

::: step 2. Type the example numbers in row 2
In row 2 type: A2 "Cat mom tee", B2 28, C2 0, E2 12, F2 4.75, G2 0.2, J2 `=0.03*B2`. These are the example figures; use your own base price and shipping later.

**You know it worked when** row 2 holds those values and no errors show.
:::

::: step 3. Add the formulas
Type: D2 `=B2+C2`, H2 `=0.065*D2`, I2 `=0.03*D2+0.25`, K2 `=E2+F2+G2+H2+I2+J2`, L2 `=D2-K2`, M2 `=L2/D2`. Format M2 as a percentage.

**You know it worked when** K2 shows 20.70, L2 shows 7.30 and M2 shows 26%.
:::

::: step 4. Add the worst-case row
Copy row 2 to row 3. Name it "Cat mom tee, Offsite Ads". Add the 15% fee by changing K3 to `=E3+F3+G3+H3+I3+J3+0.15*D3`.

**You know it worked when** L3 shows $3.10.
:::

::: step 5. Put in your real product
Copy row 2 to row 4. Replace E and F with the real base price and shipping from your print company, and B with the price you would charge. If you are in the EU, change the card fee to `=0.04*D4+0.3`.

**You know it worked when** you have a profit and a margin for your own product.
:::

::: step 6. Try three prices
Change B4 to three different prices (for example 24.99, 27.99 and 31.99) and write the profit and margin for each in a note.

**You know it worked when** you can say which price gives a margin of at least 20%.
:::

## If something goes wrong

- **K2 does not show 20.70.** Check G2 is 0.2 and J2 is 0.84, and that no cell holds text instead of a number.
- **The margin shows 0.26 instead of 26%.** Format the cell as a percentage.
- **Fees on your country's Etsy page differ.** Use your page's numbers and note the date.

## Two fees that can surprise you

::: callout warning
**Offsite Ads.** Etsy may advertise your listings on other sites. If a sale comes from one of those ads, Etsy charges an extra **15%** of the order (12% once your shop sells more than $10,000 a year). In the example that's $4.20, leaving only $3.10. Add a second row to your sheet with this fee so you know your worst case.
:::

::: callout warning
**Currency conversion.** If your listing currency is different from your bank account's currency, Etsy charges **2.5%** to convert your money. Selling from the EU? List in euros if your bank account is in euros.
:::

::: callout tip
Some EU countries (France, Italy and Spain among them) add a small **regulatory operating fee** on each sale. Check Etsy's page for your country before you finalise prices. Taxes such as VAT and US sales tax are covered in the "Open your Etsy shop" phase.
:::

## How to raise your profit

- **Raise the price a little.** Many niche designs sell on the idea, not on being cheapest. Try $29.99 or $31.99 in your sheet and see what changes.
- **Pick a printer closer to your buyers.** Shipping is often the second-biggest cost.
- **Sell bundles or higher-value items.** A sweatshirt or a large poster leaves more per sale than a sticker.
- **Don't cut the problem allowance to zero.** Misprints happen.

::: callout mistake
Don't price by copying the cheapest shop. Their costs, fees and goals are not yours. Price from your sheet, then check that you're in the normal range for your niche.
:::

::: check What is Etsy's 6.5% transaction fee charged on?

- [ ] The item price only :: Shipping you charge counts too.
- [x] The order total: item plus shipping :: Right. Put it in your sheet as 6.5% × order total.
      :::

::: check Why fill in the profit sheet before you set prices?

- [x] Small fees can turn a "good price" into almost no profit :: Right. Ten minutes now protects every price you set.
- [ ] Etsy requires it :: It's for you, not Etsy.
      :::

::: checklist My Etsy profit sheet

- The new tab has all 13 columns
- I copied the example and got $7.30 profit
- I added a row with the real base price and shipping from my print company
- I added a worst-case row with the Offsite Ads fee
  :::

::: assignment note Your first real numbers
Using the product you looked up in the last lesson, fill in a row with its real base price and shipping. Write your chosen price, your profit and your margin here, and your profit if the sale came through Offsite Ads.
:::
