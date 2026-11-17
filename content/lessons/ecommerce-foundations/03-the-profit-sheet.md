---
slug: the-profit-sheet
title: The profit sheet
summary: Build the one sheet that tells you what each sale really leaves you, before any ads.
outcome: Your profit sheet works with a sample product.
estMinutes: 20
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: free
reviewDueAt: 2027-04-26
verifyNotes: Shopify Basic card rate (2.9% + 30¢ online, US, +1% for international cards) checked on shopify.com/pricing on 2026-10-26; rates can differ by country. EU price-display rule checked on Your Europe.
sources:
  - {
      label: Shopify pricing,
      url: "https://www.shopify.com/pricing",
      note: Card processing rates per plan (US page),
    }
  - {
      label: "Your Europe: Unfair pricing",
      url: "https://europa.eu/youreurope/citizens/consumers/unfair-treatment/unfair-pricing/index_en.htm",
      note: Consumer prices in the EU must include taxes and delivery charges,
    }
---

::: why
Most beginner stores that fail never knew their real profit per sale. They counted the product price and forgot fees, refunds and tax. This sheet makes every cost visible, so you only test products that can actually make money.
:::

## Set up the sheet

Open a new Google Sheet or Excel file and name it "Profit sheet". Make one row per product and these columns:

| Column                    | What goes in it                                                               |
| ------------------------- | ----------------------------------------------------------------------------- |
| A. Product                | Its name                                                                      |
| B. Selling price          | What the customer pays, including shipping if shipping is "free"              |
| C. Tax inside the price   | Only if your prices include VAT (EU). Otherwise 0                             |
| D. Revenue                | B − C. The money that is really yours                                         |
| E. Product cost           | What the supplier charges for the item                                        |
| F. Shipping cost          | What the supplier charges to ship to your customer                            |
| G. Duties and import fees | If you or your supplier pay them for your country (a later phase covers this) |
| H. Payment fee            | Your provider's percentage × B, plus its fixed fee                            |
| I. Apps per order         | Monthly app costs ÷ the orders you expect per month                           |
| J. Refund allowance       | A share of the price you expect to lose to refunds and problems               |
| K. Total cost before ads  | E + F + G + H + I + J                                                         |
| L. Profit before ads      | D − K                                                                         |
| M. Margin before ads      | L ÷ D, as a percentage                                                        |

## A worked example

The numbers below are **example figures** to show how the sheet works. Replace them with real quotes for your product. Only the payment fee is a real rate: Shopify's Basic plan rate for online card payments, as shown on Shopify's US pricing page on 26 October 2026.

| Item                      | Example (US store)                |
| ------------------------- | --------------------------------- |
| Selling price (B)         | $39.99                            |
| Tax inside the price (C)  | $0 (US sales tax is added on top) |
| Revenue (D)               | $39.99                            |
| Product cost (E)          | $9.00                             |
| Shipping cost (F)         | $6.00                             |
| Duties (G)                | $0 in this example                |
| Payment fee (H)           | 2.9% × 39.99 + $0.30 = $1.46      |
| Apps per order (I)        | $0.50                             |
| Refund allowance (J)      | 5% × 39.99 = $2.00                |
| **Total before ads (K)**  | **$18.96**                        |
| **Profit before ads (L)** | **$21.03**                        |
| **Margin (M)**            | **53%**                           |

This product leaves about $21 per sale **before** you pay to find the customer. The next lesson shows how much of that you can spend on ads.

::: callout warning
In the EU, prices shown to consumers must include taxes and delivery charges. So if you sell for €39.99 and VAT is included, part of that money is the government's. Put it in column C. (The VAT rate depends on the country; the "Your country's rules" lessons explain this.)
:::

::: callout tip
Selling to customers abroad usually costs more in card fees. On Shopify's US pricing page, international cards add 1% to the rate. Use the rate for **your** provider and country.
:::

::: callout mistake
Don't leave the refund allowance at zero. Some parcels get lost, some customers change their mind and some products break. If you don't plan for it, every problem eats directly into profit you thought you had.
:::

::: check What do most failed beginner stores forget?

- [ ] The product price :: That's usually the one cost they do count.
- [x] Fees, refunds and tax :: Right. The sheet makes every cost visible before you test.
      :::

::: check What is "profit before ads"?

- [x] Revenue minus all costs except ads :: Right. Product, shipping, duties, payment fee, apps and refunds.
- [ ] The selling price minus the product cost :: That leaves out shipping, fees and refunds.
- [ ] What's left after ads :: That's your final profit, not profit before ads.
      :::

::: checklist My profit sheet

- The sheet has all 13 columns
- I filled one row with the example above and got the same result
- I added a second row with a product I like, using my best guesses
  :::

::: assignment note Build and test your sheet
Build the sheet, copy in the worked example and check you get $21.03 profit before ads. Then add one row with any product you find interesting and write its margin here. Guesses are fine for now.
:::
