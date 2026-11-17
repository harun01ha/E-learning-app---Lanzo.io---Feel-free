---
slug: kdp-royalties-printing
title: Royalties and printing costs, with a worked example
summary: Learn how much you earn per ebook and paperback sale, including the 2026 rules and printing costs, with real numbers.
outcome: You can work out your royalty for any price before you publish.
estMinutes: 40
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Ebook: 35% or 70% of list price without VAT; 70% minus delivery cost (average about $0.06 per unit, by file size); 70% band $2.99-$12.99 on Amazon.com from 7 July 2026 (was $9.99 since 2007). Paperback Amazon.com: 50% at list price $9.98 or less, 60% at $9.99 or more, minus printing; EU stores 9.98/9.99 EUR; UK 7.98/7.99 GBP; Expanded Distribution 40%. Printing (Amazon.com, black ink, white/cream): 24-110 pages $2.30 regular / $2.84 large trim; 110-828 pages $1.00 + $0.012 per page regular, $0.017 large. EU: 0.75 EUR + 0.012. Regular trim up to 6.12 x 9 in. Worked examples are ours. Checked 2026-11-07.  Steps added 2026-11-17; Amazon and KDP screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon KDP: eBook list price requirements",
      url: "https://kdp.amazon.com/en_US/help/topic/G200634560",
      note: "The 70% price band and the July 2026 change",
    }
  - {
      label: "Amazon KDP: eBook royalties",
      url: "https://kdp.amazon.com/en_US/help/topic/G200644210",
      note: "35% and 70% options and delivery costs",
    }
  - {
      label: "Amazon KDP: Paperback royalty",
      url: "https://kdp.amazon.com/help/topic/G201834330",
      note: "50% and 60% thresholds per marketplace",
    }
  - {
      label: "Amazon KDP: Paperback printing cost",
      url: "https://kdp.amazon.com/en_US/help/topic/G201834340",
      note: Printing cost tables,
    }
  - {
      label: "Amazon KDP: Royalty calculator",
      url: "https://kdp.amazon.com/en_US/royalty-calculator",
      note: "Check your own numbers",
    }
---

::: why
Price decides what you earn per copy and whether ads can ever pay off. A few cents of printing cost or a price one cent below a threshold can halve your royalty. Do the maths before you publish, not after.
:::

## Ebook royalties

You pick one of two options:

| Option  | Rate                                                            | When you can use it                                                |
| ------- | --------------------------------------------------------------- | ------------------------------------------------------------------ |
| **70%** | 70% of the list price (without VAT) minus a small delivery cost | Price **$2.99 to $12.99** on Amazon.com, in the eligible countries |
| **35%** | 35% of the list price                                           | Any allowed price                                                  |

- **New in 2026:** since **7 July 2026**, the 70% option goes up to **$12.99** (it was $9.99 since 2007). Other Amazon stores got matching changes.
- The **delivery cost** depends on the file size. Amazon says it averages about **$0.06** per sale. Big image-heavy files cost more.

## Paperback royalties

Paperback royalty = **rate × list price − printing cost**.

| Store                                                    | 50% rate            | 60% rate            |
| -------------------------------------------------------- | ------------------- | ------------------- |
| Amazon.com                                               | Price $9.98 or less | Price $9.99 or more |
| Amazon EU stores (.de, .fr, .es, .it, .nl, .ie, .com.be) | €9.98 or less       | €9.99 or more       |
| Amazon.co.uk                                             | £7.98 or less       | £7.99 or more       |

Copies sold through **Expanded Distribution** (bookshops and libraries outside Amazon) earn 40% minus printing.

## Printing costs (black ink, Amazon.com)

| Pages      | Regular size (up to 6.12 × 9 in) | Large size              |
| ---------- | -------------------------------- | ----------------------- |
| 24 to 110  | $2.30 flat                       | $2.84 flat              |
| 110 to 828 | $1.00 + $0.012 per page          | $1.00 + $0.017 per page |

EU stores: €0.75 + €0.012 per page for regular sizes. Colour ink costs much more (the "Make an activity or low-content book" phase).

## Worked example 1: a 120-page guide (our example)

6 × 9 inch paperback, black ink, 120 pages. Printing = $1.00 + 120 × $0.012 = **$2.44**.

| List price | Rate | Royalty                   |
| ---------- | ---- | ------------------------- |
| $8.99      | 50%  | $4.50 − $2.44 = **$2.06** |
| $9.99      | 60%  | $5.99 − $2.44 = **$3.55** |
| $12.99     | 60%  | $7.79 − $2.44 = **$5.35** |

Ebook of the same guide at $4.99, 70% option: about $3.49 − $0.06 = **$3.43**.

::: image kdp-how-it-works-04-d.png
Worked example 1 as a picture: one dollar more moves you to the 60% rate and adds $1.49 per copy.
:::

## Worked example 2: a colouring book (our example)

8.5 × 11 inch (large size), black ink, 100 pages. Printing = **$2.84**.

| List price | Rate | Royalty                   |
| ---------- | ---- | ------------------------- |
| $7.99      | 50%  | $4.00 − $2.84 = **$1.16** |
| $9.99      | 60%  | $5.99 − $2.84 = **$3.15** |

Raising the price by $2 almost triples the royalty. This is why many activity books sit at $9.99 or above.

## Do it, step by step

::: step 1. Build the royalty sheet
Open a sheet and name a tab "Royalty". In row 1 type: Book, Pages, Price, Printing cost, Rate, Royalty. In row 2 type: `Guide`, 120, 8.99.

**You know it worked when** row 2 holds the name, the pages and the price.
:::

::: step 2. Add the formulas
For a regular size paperback type these in row 2:

- D2 (printing): `=IF(B2<=110,2.3,1+0.012*B2)`
- E2 (rate): `=IF(C2>=9.99,0.6,0.5)`
- F2 (royalty): `=ROUND(E2*C2-D2,2)`

**You know it worked when** D2 shows 2.44, E2 shows 0.5 and F2 shows 2.06.
:::

::: step 3. Test the price threshold
Copy row 2 into rows 3 and 4 and change the prices to 9.99 and 12.99.

**You know it worked when** F3 shows 3.55 and F4 shows 5.35, and you can see that one dollar more added about $1.49 per copy.
:::

::: step 4. Add the ebook line
In a new row type `Guide ebook` and a price of 4.99. In F5 type `=ROUND(0.7*C5-0.06,2)`.

**You know it worked when** F5 shows 3.43.
:::

::: step 5. Price your own idea
Pick your best idea from lesson 1. Type its pages and three prices (for example 8.99, 9.99, 12.99). For a large size such as 8.5 x 11, change D to `=IF(B2<=110,2.84,1+0.017*B2)`. Then open KDP's royalty calculator page (search "KDP royalty calculator") and check one of your rows against it.

**You know it worked when** your sheet and the calculator agree within a few cents, and you can name the price you'd choose.
:::

## If something goes wrong

- **Your result is a few cents off the calculator.** Prices change, or the calculator rounds differently. Trust the calculator, then update your sheet.
- **Your royalty is negative.** The price is too low for the page count. Raise the price or cut pages.
- **Colour pages.** Colour printing costs much more. Don't use these numbers for colour books.

::: callout tip
Always confirm your numbers with KDP's **royalty calculator** before you publish. Prices and costs change, and the calculator shows every store.
:::

::: callout mistake
Pricing a paperback at $9.98 or $8.99 "to look cheap". On Amazon.com you drop to the 50% rate and may earn less than half of what $9.99 would give you.
:::

::: check A paperback on Amazon.com is priced at $9.98. Which royalty rate applies?

- [x] 50% :: Right. At $9.99 or more it's 60%. One cent can change a lot.
- [ ] 60% :: 60% starts at $9.99.
      :::

::: check How is a paperback royalty worked out?

- [ ] Rate × list price :: The printing cost comes off too.
- [x] Rate × list price − printing cost :: Right. Do this sum before you set your price.
      :::

::: checklist Royalty maths

- I know the ebook 70% price band ($2.99 to $12.99)
- I know the paperback 50%/60% threshold
- I can calculate printing cost for my page count
- I'll check the KDP calculator before publishing
  :::

::: assignment note Price three books
Use the calculator for a 100-page colouring book and a 150-page guide at three prices each. Write down the royalty per copy for ebook and paperback.
:::
