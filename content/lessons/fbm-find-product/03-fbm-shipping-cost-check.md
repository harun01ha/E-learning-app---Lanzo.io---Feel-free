---
slug: fbm-shipping-cost-check
title: "The shipping cost check: weight, size and zones before you choose"
summary: Estimate what each idea will cost to ship, using real carrier calculators, dimensional weight and a far zone, and compare it with Amazon's FBA fee.
outcome: Each of your top ideas has an estimated packed size, billable weight, label price and FBA fee in your sheet.
estMinutes: 40
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "USPS: dimensional weight for parcels over 1 cubic foot, divisor 139 from 12 July 2026 (was 166), fractions of an inch now round up (ship.com summary of the USPS change; Shippo, May 2026). UPS: divisor 139 for daily rates, 166 for retail rates (ups.com). Zones run from 1 (close) to 8 (far) in the mainland US. Example box and prices are made up to show the method. Checked 2026-11-06.  Steps added 2026-11-17; Seller Central and Amazon calculator screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Ship.com: New USPS dimensional weight rules (July 2026)",
      url: "https://www.ship.com/post/usps-dimensional-weight-rules-2026",
      note: "Divisor change from 166 to 139, rounding up",
    }
  - {
      label: "UPS: Package dimensions, size limits and weight",
      url: "https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight",
      note: UPS dimensional weight divisors,
    }
  - {
      label: "Shippo: USPS Ground Advantage rates, rules and limits (2026)",
      url: "https://goshippo.com/blog/usps-parcel-select-ground-cost-sizes-and-how-it-works",
      note: When USPS applies dimensional weight,
    }
---

::: why
Shipping is usually your biggest cost after the product itself, and it's decided by the box, not the product. Two ideas with the same price can have very different profits once you know what each costs to post across the country.
:::

## Three things set the price

1. **Billable weight:** the higher of the real weight and the **dimensional weight** of the packed box.
2. **Zone:** how far the parcel travels. In the mainland US, zones run from 1 (nearby) to 8 (across the country).
3. **Service:** ground is cheapest; faster services cost more.

::: diagram flow What sets a label price

- Billable weight :: the higher of real and dimensional weight
- Zone :: 1 (nearby) to 8 (across the US)
- Service :: ground is cheapest
  :::

## Dimensional weight in 2026

Carriers charge big, light boxes as if they were heavier:

**Dimensional weight (lb) = length × width × height (inches) ÷ divisor**

| Carrier | Divisor                                   | When it applies                                |
| ------- | ----------------------------------------- | ---------------------------------------------- |
| USPS    | **139** since 12 July 2026 (was 166)      | Parcels over 1 cubic foot (1,728 cubic inches) |
| UPS     | 139 for daily rates, 166 for retail rates | All parcels                                    |

USPS also now rounds each side **up** to the next whole inch, so a 14.1 inch side counts as 15.

**Example** (made up to show the method): a cookware set weighs 11 lb packed, in a 16 × 12 × 10 inch box. Volume: 1,920 cubic inches, more than 1 cubic foot. Dimensional weight: 1,920 ÷ 139 = 13.8, so it's billed as **14 lb**, not 11. A 15 × 12 × 9 box (1,620 cubic inches) would be under 1 cubic foot, so USPS would bill the real 11 lb.

## Your check, for each idea

1. **Guess the packed size and weight.** Use a similar product's listing (Amazon shows item weight and size) and add about 1 inch per side and a little weight for packaging.
2. **Work out the billable weight** with the formula above.
3. **Get a label price** from the carrier's online calculator (USPS, UPS) for your zip code to a far zone, for example from the east coast to California.
4. **Get the FBA fee** for the same size and weight from Amazon's **Revenue Calculator**.
5. **Put both in your profit sheet** (FBM and FBA tabs).

| Idea | Packed size | Real weight | Billable weight | Label, far zone | FBA fee |
| ---- | ----------- | ----------- | --------------- | --------------- | ------- |
|      |             |             |                 |                 |         |

## Do it, step by step

::: step 1. Build the shipping tab
In your sheet add a tab named "Shipping". In row 1 type: Idea, Length, Width, Height, Real weight (lb), Volume, Billable weight, Label far zone, FBA fee, Gap. Type the first example in row 2: `Cookware set`, 16, 12, 10, 11.

**You know it worked when** row 2 holds the name and the four numbers.
:::

::: step 2. Add the formulas
In F2 type `=ROUNDUP(B2,0)*ROUNDUP(C2,0)*ROUNDUP(D2,0)`. In G2 type `=IF(F2>1728,MAX(E2,ROUNDUP(F2/139,0)),E2)`. In J2 type `=I2-H2` (FBA fee minus your label: a positive number means FBM is cheaper to ship).

**You know it worked when** F2 shows 1,920 and G2 shows 14 for the cookware example.
:::

::: step 3. Test the cut-off
Add a second row with 15, 12, 9 and 11 lb. Check the result.

**You know it worked when** F3 shows 1,620 and G3 shows 11, because the box is under 1 cubic foot of 1,728 cubic inches.
:::

::: step 4. Get a real label price
Pick your top idea. Estimate the packed size (product plus 1 inch a side) and weight. Open the website of USPS or UPS and use its online price calculator: type a zip code near you as the origin and a zip code across the country as the destination, then enter size and weight. Write the cheapest ground price in H.

**You know it worked when** H has a price for a far zone, not your own city.
:::

::: step 5. Get the FBA fee and finish the table
Open Amazon's Revenue Calculator (you used it in the quick win), find a similar product and write its Amazon Fulfillment fee in I. Repeat steps 4 and 5 for your top 5 ideas.

**You know it worked when** five rows have a label price, an FBA fee and a gap, and you can name the idea with the biggest gap.
:::

## If something goes wrong

- **The carrier calculator won't take your size.** Round each side up to a whole inch and try again.
- **A label costs more than the FBA fee for every idea.** Then FBM is not a good fit for these products. Try heavier or bulkier ideas, or move to FBA.
- **You don't know the packed weight.** Weigh a similar item at home and add 5 to 10 percent for the box.

::: callout tip
Labels bought through Amazon's Buy Shipping or a shipping app are usually cheaper than the retail price on a carrier's website. Retail prices are fine for this check: if the idea works at retail, it works better later.
:::

::: callout mistake
Don't price shipping to the zone next door. Your buyers will be all over the country, so plan with a far zone and treat close orders as a bonus.
:::

::: check An 11 lb product ships in a big box with a dimensional weight of 14 lb. What are you billed for?

- [ ] 11 lb :: Carriers charge the higher of the two.
- [x] 14 lb :: Right. A slightly smaller box can save money on every order.
      :::

::: check Which sets the label price?

- [ ] Only the product's weight :: The box and distance matter too.
- [x] Billable weight, zone (distance) and service :: Right. Shipping is decided by the box, not just the product.
      :::

::: checklist My shipping check

- I estimated packed size and weight for each top idea
- I worked out billable weight with the right divisor
- I got a far-zone label price for each
- I got the FBA fee for each from the Revenue Calculator
- Both are in my profit sheet
  :::

::: assignment note My shipping table
Paste your table for your top 5 ideas and write which one has the biggest gap in favour of FBM.
:::
