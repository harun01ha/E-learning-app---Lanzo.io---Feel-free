---
slug: amazon-fbm-fees-2026
title: "Every Amazon FBM fee in 2026, and the costs that replace FBA fees"
summary: Know exactly what Amazon charges an FBM seller, and the shipping, packaging and returns costs you pay instead of Amazon's warehouse fees.
outcome: You have a list of every Amazon fee and every own cost for one FBM order.
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Checked 2026-11-06. Professional plan $39.99 a month, Individual $0.99 per item; referral fee is a share of the total price including shipping, usually 15%, minimum $0.30 (sell.amazon.com/pricing; Aura, Jul 2026). Refund administration fee keeps 20% of the referral fee, up to $5 (Kase, Jun 2026). No FBA fulfilment, storage or inbound placement fees for FBM orders. The 3.5% fuel surcharge applies to FBA and MCF fees, not to FBM (SellerSprite, Jun 2026). Prepaid return labels required in most seller-fulfilled categories (Feedvisor, Apr 2026).  Steps added 2026-11-17; Seller Central and Amazon calculator screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon: Selling plans and referral fees",
      url: "https://sell.amazon.com/pricing",
      note: Plan and referral fees,
    }
  - {
      label: "Kase: The 2026 guide to Amazon FBM",
      url: "https://kase.com/blog/guide-to-amazon-fbm-fulfilled-by-merchant/",
      note: Refund administration fee,
    }
  - {
      label: "Aura: Amazon FBM guide (Jul 2026)",
      url: "https://goaura.com/blog/amazon-fbm",
      note: Referral fee on item plus shipping,
    }
  - {
      label: "Feedvisor: Fulfillment by Merchant",
      url: "https://feedvisor.com/university/fulfillment-by-merchant/",
      note: Prepaid return labels,
    }
---

::: why
FBM has fewer Amazon fees than FBA, which makes it look cheap. But you take over the costs Amazon's warehouses used to cover. If you only count Amazon's side, your profit sheet will lie to you.
:::

## What Amazon charges you

| Fee                           | How much                                                                                               | When                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------- |
| **Professional plan**         | $39.99 a month                                                                                         | Every month                  |
| _or_ Individual plan          | $0.99 per item sold, no monthly fee                                                                    | Each sale                    |
| **Referral fee**              | A share of the **total** the buyer pays, item **plus shipping**. 15% in most categories, minimum $0.30 | Each sale                    |
| **Refund administration fee** | Amazon keeps 20% of the referral fee, up to $5                                                         | Each refund                  |
| Advertising                   | What you choose to spend                                                                               | Optional, but usually needed |

For a beginner selling more than about 40 items a month, the Professional plan works out cheaper, and you need it for ads and most reports.

::: diagram compare What one FBM order costs you
A: Paid to Amazon
B: Paid by you, outside Amazon

- Every month :: Professional plan, $39.99 | Storage at home is free
- Every sale :: Referral fee, often 15% of item + shipping | Label and packaging
- Problems :: 20% of the referral fee on refunds, up to $5 | Return labels, lost parcels
- Optional :: Ads | Your time (count it)
  :::

## Do it, step by step

::: step 1. Open a fee tab
In your profit sheet add a tab named "FBM fees". In A1 to B1 write: Item, Amount. Down column A from row 2 write: Price, Referral fee, Shipping label, Packaging, Return allowance, Your time, Total own and Amazon costs.

**You know it worked when** the tab shows seven labels in column A.
:::

::: step 2. Fill in one example order
Use your product idea, or the example of a $24.99 item. Type the price in B2. In B3 type `=MAX(0.3,0.15*B2)` for the referral fee (use your category's percentage if it is not 15%). Then type guesses in B4 (label, for example 6.5), B5 (packaging, for example 0.4) and B7 (your time: minutes times hourly rate divided by 60, for example `=5*15/60`). In B6 type `=0.04*B2` as a return allowance.

**You know it worked when** B3 shows 3.7485 (or 3.75 when rounded) for a price of 24.99.
:::

::: step 3. Add up and compare
In B8 type `=SUM(B3:B7)`. In B9 type `=B2-B8` and label A9 "Left before ads and stock". Look at the number.

**You know it worked when** B8 shows about 12.90 and B9 about 12.09 for the example.
:::

::: step 4. Pick your plan
In A11 type "Items per month I expect". Type a number in B11. In B12 type `=IF(B11*0.99>39.99,"Professional","Individual")`. The break-even is about 40 items, since 40 times $0.99 is $39.60.

**You know it worked when** the cell says "Professional" for 50 and "Individual" for 20.
:::

::: step 5. Test the shipping trick
Change B2 to 20 and add a shipping line of 5 as "buyer pays": the referral fee on 25 is the same as on a $25 item. Type `=MAX(0.3,0.15*25)` in a spare cell and compare with the fee on a $20 item with free shipping.

**You know it worked when** you can say in one sentence why charging shipping does not lower the referral fee.
:::

## If something goes wrong

- **Your total looks too low.** You may have left out the return allowance or your time. Both are real costs.
- **You can't find your category's percentage.** Use 15% as a safe guess for now, and look it up in Seller Central's fee page before you list.
- **A formula shows an error.** Check that numbers are typed without a dollar sign in the cell, and that formulas start with `=`.

::: callout tip
Because the referral fee includes shipping, charging $5 shipping on a $20 item costs the same fee as a $25 item with free shipping. Pick whichever buyers prefer: usually free shipping.
:::

## What Amazon doesn't charge you

No FBA fulfilment fee, no monthly storage fee, no inbound placement fee, no aged stock surcharge and no 3.5% fuel surcharge (that applies to Amazon's fulfilment fees, not yours).

## What you pay instead

| Cost                        | What it is                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| **Shipping labels**         | Per order, by weight, size and distance (zone)                                             |
| **Packaging**               | Mailer or box, tape, filler, label paper                                                   |
| **Return labels**           | In most categories you must offer prepaid return labels, and often pay for them            |
| **Your time**               | Picking, packing, messages, returns. Put a price on it, even if you don't pay yourself yet |
| **Storage**                 | Free at home, or a monthly fee if you use a 3PL later                                      |
| **Lost or damaged parcels** | Some are covered by carriers or Amazon's claims, some aren't                               |

Carriers also charge by **dimensional weight** on larger boxes, like Amazon does with FBA. A big light box can cost more to ship than its real weight suggests.

::: callout mistake
Don't value your own time at zero. If FBM only makes a profit because you work for free, it won't survive the day you need help.
:::

::: check What is the referral fee based on with FBM?

- [ ] The item price only :: It includes shipping.
- [x] The total the buyer pays: item plus shipping :: Right. So $5 shipping on a $20 item costs the same fee as $25 with free shipping.
      :::

::: check Which cost do you pay with FBM instead of Amazon's warehouse fees?

- [ ] The FBA fulfilment fee :: That's not charged on FBM orders.
- [x] Shipping labels, packaging and return labels :: Right. Count them or your profit sheet will lie.
      :::

::: checklist My FBM fees

- I know the two plans and which one I need
- I know the referral fee includes shipping
- I know the refund administration fee
- I listed my own costs: labels, packaging, returns, time
- I know carriers can charge by dimensional weight
  :::

::: assignment note My fee list
List every Amazon fee and every own cost for one order of your product idea, with a rough guess for each own cost.
:::
