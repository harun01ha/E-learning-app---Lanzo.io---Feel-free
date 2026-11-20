---
slug: fba-prep-labels-boxes
title: "Prep, labels and boxes: getting units and cartons Amazon-ready"
summary: Make sure every unit is labelled and every carton meets Amazon's size, weight and labelling rules before it leaves the factory.
outcome: Your supplier has a written carton and labelling spec, and your inspector checks it.
estMinutes: 40
difficulty: medium
estCostText: Usually included by the supplier; a prep company charges per unit if needed
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "US FBA cartons: generally at most 50 lb and 25 inches on any side unless the item itself is bigger; over 50 lb needs Team Lift labels (AccelerList help article). Amazon US prep and item labelling services ended 1 Jan 2026 (SP-API changelog). Unit label rules from the Brand, safety and packaging phase (commingling end 31 Mar 2026). Box content information and FBA box ID labels are generated in Send to Amazon. Checked 2026-11-06. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "AccelerList: Amazon FBA box weight and dimension requirements (US)",
      url: "https://intercom.help/myaccelerlist/en/articles/15183136-amazon-fba-box-weight-dimension-requirements-us-marketplace",
      note: "50 lb and 25 inch carton limits",
    }
  - {
      label: "Amazon SP-API: US FBA prep and labelling services end 1 January 2026",
      url: "https://developer-docs.amazon/sp-api/changelog/us-fba-prep-and-labeling-services-to-end-january-1-2026",
      note: Amazon no longer preps or labels units,
    }
---

::: why
Amazon's warehouses process millions of boxes a day with scanners and strict rules. A carton that's too heavy, a missing label or a unit with the wrong barcode can be refused, charged extra or lost in the system.
:::

## Unit level (each product)

- One scannable barcode per unit: your GTIN (brand owners in Brand Registry) or an FNSKU label covering any other barcode (the "Brand, safety and packaging" phase)
- Packaging that survives a drop, poly bags with the right warning
- Sets marked "Sold as set, do not separate"

Since **January 2026** Amazon doesn't prep or label units in the US. Your **factory** must do it, or a **prep company** in the US if your forwarder delivers there first.

## Carton level (each shipping box)

| Rule     | Detail                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Weight   | Generally **50 lb (22.6 kg) or less**. Over 50 lb needs "Team Lift" labels                                         |
| Size     | Generally **25 inches (63.5 cm) or less** on any side, unless the item itself is bigger                            |
| Box      | Strong, undamaged corrugated carton, properly taped                                                                |
| Contents | One product per carton is simplest for a first shipment                                                            |
| Labels   | An **FBA box ID label** on each carton, printed from Send to Amazon (next lesson), on a flat side, not over a seam |

::: callout tip
Ask your supplier to pack the **same number of units in every carton** (for example 50). It makes the Send to Amazon form much faster and avoids counting mistakes.
:::

## Box content information

Amazon needs to know what's in each box. When every carton has the same product and quantity, you tell Amazon "X cartons of Y units each" in Send to Amazon. Missing box contents can lead to manual processing fees.

## Write it into your order

Send your supplier a one-page **carton spec**:

- Units per carton
- Maximum carton size and weight
- Carton material and taping
- Where to place the FBA box labels (you'll send the label PDF later)
- Shipping marks your forwarder asks for

And add to your **inspection checklist**: unit labels correct and scannable, carton weight under 50 lb, carton size under 25 inches, box labels in place.

::: callout mistake
Don't let the factory print box labels before your shipment plan is final. Box labels are specific to each shipment and destination. Send them only after Send to Amazon creates them.
:::

## Do it, step by step

::: step 1. Write the unit spec

1. Each unit: barcode label as decided, poly bag rules (warning, 1.5 mil), no loose parts.
2. Label size and place on the pack.

**You know it worked when** the unit spec is written.
:::

::: step 2. Write the carton spec

1. Cartons up to 50 lb and 25 inches per side (standard), one SKU per carton where possible.
2. Same number of units in every carton.

**You know it worked when** the carton spec is written.
:::

::: step 3. Plan box content information

1. Choose web form entry in Send to Amazon or 2D barcodes.
2. FBA box ID label on each carton (not on a seam).

**You know it worked when** box content method is chosen.
:::

::: step 4. Send it with your order

1. Send the specs to your supplier and inspector.
2. Ask for photos of packed and labelled cartons.

**You know it worked when** photos confirm the spec.
:::

## If something goes wrong

- **Carton too heavy:** fewer units per carton.
- **Labels missing:** relabel before pickup.
- **Mixed SKUs:** list content per box.
- **Wrong label size:** reprint.

::: checklist My prep plan

- Every unit has exactly one correct barcode
- My factory (or a prep company) will do all prep and labels
- Cartons stay under 50 lb and 25 inches
- My carton spec is sent to the supplier
- My inspection checklist includes labels and cartons
  :::

::: assignment note My carton spec
Paste your carton spec: units per carton, carton size and weight, and who applies unit and box labels.
:::
