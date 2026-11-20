---
slug: fba-barcodes-gtin-fnsku
title: "Barcodes: GTIN, FNSKU and the 2026 labelling rules"
summary: Get a real GTIN for your product, understand Amazon's FNSKU label, and know what changed in 2026 so your stock is accepted.
outcome: You have a GTIN and a clear decision on which barcode goes on each unit, sent to your supplier.
estMinutes: 35
difficulty: medium
estCostText: About $30 for one GS1 US GTIN (one-time)
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Checked 2026-11-06. Amazon ended FBA commingling for stock shipped from 31 Mar 2026: resellers must put an FNSKU on every unit; brand owners with the Brand Representative role and valid GTINs don't need stickers; products without a manufacturer barcode or with a GTIN exemption need FNSKUs (PPC Land, 24 Mar 2026, quoting Amazon's forum announcement). Amazon's US prep and item labelling services ended 1 Jan 2026 (Amazon SP-API changelog). GS1 US single GTIN licence $30, no renewal (barcode.graphics, a GS1 US partner). Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "PPC Land: Amazon ends FBA commingling on March 31",
      url: "https://ppc.land/amazon-ends-fba-commingling-on-march-31-what-really-changes-for-sellers/",
      note: Who must use FNSKU labels from 31 March 2026,
    }
  - {
      label: "Amazon SP-API: US FBA prep and labelling services end 1 January 2026",
      url: "https://developer-docs.amazon/sp-api/changelog/us-fba-prep-and-labeling-services-to-end-january-1-2026",
      note: Amazon no longer preps or labels units in the US,
    }
  - {
      label: "Barcode Graphics: Single GS1 US barcodes",
      url: "https://www.barcode.graphics/gs1-us-gtin-upc-barcodes/",
      note: "$30 GS1 US single GTIN licence",
    }
---

::: why
Every product needs a real barcode to be listed on Amazon. If your stock goes to Amazon's warehouses (FBA), a wrong label can also get units refused, mixed up with someone else's stock, or marked defective with no refund. The rules changed in 2026, so older guides are wrong here.
:::

## Two kinds of barcodes

| Barcode                                            | What it is                                                       | Where it comes from                    |
| -------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------- |
| **GTIN** (often a UPC in the US, an EAN in Europe) | A worldwide product number                                       | Bought from **GS1**, the official body |
| **FNSKU**                                          | Amazon's own label number for **your** units in **your** account | Generated free in Seller Central       |

To create a new listing, Amazon normally needs a **GTIN**. Amazon checks GTINs against GS1's database.

::: callout warning
Don't buy cheap barcodes from resellers on marketplaces. Amazon checks that GTINs are registered to your brand with GS1, and recycled codes can get listings removed.
:::

## Getting a GTIN

- For one product, **GS1 US** sells a single GTIN for about **$30**, one-time, with no renewal.
- If you'll have several products or colours, a GS1 company prefix with a block of numbers may be cheaper per code. Check GS1 US prices.
- Each colour or size is a different product and needs its own GTIN.

## What changed in 2026

1. **No more commingling (from 31 March 2026).** Amazon used to mix identical units from different sellers. Now:
   - **Brand owners** in Brand Registry (as Brand Representative) with a valid GTIN don't need an Amazon label. The GTIN barcode on the box is enough.
   - **Everyone else**, and any product without a manufacturer barcode, must put an **FNSKU label on every unit**.
   - Units without the right label are marked defective and aren't refunded if lost.
2. **Amazon no longer labels or preps units in the US (from 1 January 2026).** You can't pay Amazon to stick labels on for you. Your supplier or a prep company must do it.

## If you ship orders yourself (FBM)

You need the **GTIN** only. FNSKU labels and the 2026 commingling and prep changes below are about stock stored in Amazon's warehouses. Still print the GTIN on the box: it costs nothing extra and keeps the door open if you later send some stock to FBA.

## What to do for your first product

| Your situation at shipping time              | Barcode on each unit                        |
| -------------------------------------------- | ------------------------------------------- |
| Shipping every order yourself (FBM)          | GTIN only                                   |
| Brand Registry done, GTIN printed on the box | GTIN only                                   |
| Brand Registry not done yet                  | FNSKU label on every unit                   |
| Not sure                                     | FNSKU label on every unit (always accepted) |

::: callout tip
The simplest safe choice for a first order: **print the GTIN on the box, and have the factory stick the FNSKU label over it** so only one barcode can be scanned. Send the supplier the FNSKU label file from Seller Central once your listing exists (the "Seller account and listing" phase), and make "correct label on every unit" part of your inspection checklist.
:::

::: callout mistake
Don't cover the FNSKU with tape or put two different scannable barcodes side by side without covering one. Amazon's scanners must find exactly one barcode on the unit.
:::

## Do it, step by step

::: step 1. Buy a GTIN from GS1

1. On the GS1 US site choose a single GTIN (about $30) for one product, or a company prefix if you plan many.
2. Enter the product description and brand in the GS1 portal and download the barcode image.

**You know it worked when** you own a GTIN registered to your brand.
:::

::: step 2. Decide which barcode goes on each unit

1. Follow 'What changed in 2026' above for FBA units (Amazon barcode or manufacturer barcode).
2. Write the decision with label size (for example 2 x 1 inch).

**You know it worked when** your barcode decision is written.
:::

::: step 3. Send the label files to your supplier

1. Send the GTIN barcode or FNSKU PDF from **Print item labels**, with size and placement on the pack.
2. Ask for a photo of one labelled sample, and test-scan it with a phone barcode app.

**You know it worked when** the supplier's photo shows the right label and it scans.
:::

::: step 4. Add the GTIN to your listing

1. In the listing, **Product ID** field, choose GTIN or UPC and paste the number.
2. Save and check no error appears.

**You know it worked when** the listing accepts the GTIN.
:::

## If something goes wrong

- **GTIN error:** use a GS1 number registered to your brand.
- **Label scans badly:** print larger, on white, with clear margins.
- **Wrong label on units:** relabel before shipping or pay Amazon's label service.
- **Ship orders yourself (FBM):** follow the FBM section.

::: checklist My barcodes

- I bought a GTIN from GS1 (one per colour or size)
- I know what an FNSKU is and whether I need one (FBA only)
- If I use FBA, I know the March 2026 commingling change and the January 2026 prep change
- I decided which barcode goes on each unit and told my supplier
- "Correct barcode on every unit" is on my inspection checklist
  :::

::: assignment note My barcode plan
Write your GTIN number(s), your choice from the table, and who will apply the labels.
:::
