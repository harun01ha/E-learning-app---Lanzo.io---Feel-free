---
slug: kdp-paperback-cover
title: Paperback full-wrap cover and the cover calculator
summary: Build a print cover with back, spine and front in one PDF, using KDP's cover calculator and template for the exact size.
outcome: You can create a correctly sized paperback cover PDF for your page count.
estMinutes: 60
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Create a paperback cover (G201953020): single PDF with back, spine, front; bleed 0.125 in (3.2 mm) top, bottom, outside; width = bleed + back + spine + front + bleed; height = bleed + trim height + bleed; spine width per page: white B&W 0.002252 in, cream 0.0025 in, premium colour 0.002347 in, standard colour 0.002252 in; spine text needs at least 79 pages (Cover Creator 80), 0.0625 in from spine edges; KDP can place barcode; cover calculator and template generator at kdp.amazon.com/cover-calculator. Submission guidelines (G201857950): keep important content at least 0.25 in from edges; fonts embedded. Worked example ours. Checked 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon KDP: Create a paperback cover",
      url: "https://kdp.amazon.com/help?topicId=G201953020",
      note: "Size formula, spine and barcode",
    }
  - {
      label: "Amazon KDP: Cover calculator and template generator",
      url: "https://kdp.amazon.com/cover-calculator",
      note: "Exact template for your book",
    }
---

::: why
A print cover wraps around the whole book, and its width depends on your page count and paper. A few millimetres off and text slides onto the spine. KDP's free template removes the guesswork.
:::

## What the file is

One **PDF** containing, from left to right: **back cover, spine, front cover**, plus **0.125 in (3.2 mm) bleed** on the top, bottom and outside edges.

## The size formula

- **Width** = bleed + back + spine + front + bleed
- **Height** = bleed + trim height + bleed
- **Spine width** = page count × paper thickness:

| Paper             | Per page    |
| ----------------- | ----------- |
| White (black ink) | 0.002252 in |
| Cream (black ink) | 0.0025 in   |
| Premium colour    | 0.002347 in |
| Standard colour   | 0.002252 in |

**Worked example (ours):** 6 × 9 in, 120 pages, white paper.
Spine = 120 × 0.002252 = **0.27 in**. Width = 0.125 + 6 + 0.27 + 6 + 0.125 = **12.52 in**. Height = 0.125 + 9 + 0.125 = **9.25 in**.

## Easier: use KDP's template

::: image kdp-cover-04-a.png
KDP's cover calculator: pick paperback, ink, paper, trim size and page count to get your template.
:::

1. Open KDP's **cover calculator and template generator**.
2. Enter binding, ink and paper, trim size and **final page count**.
3. Download the template (PDF and PNG). It marks the bleed, spine, safe areas and **barcode** area.
4. Place the template as a bottom layer in your design tool, design on top, then hide the template before export.

## Spine and back cover

- **Spine text** only if your book has at least **79 pages** (80 in Cover Creator). Keep it at least 0.0625 in from the spine edges.
- Back cover: short description or benefit list, author line, and leave the **barcode area** empty (KDP adds the barcode).
- Keep important text at least **0.25 in** from the trim edges.

## Export

- **PDF**, fonts embedded, images at 300 DPI.
- Size exactly as the calculator says.

::: callout warning
If your page count changes, the spine changes. Make the cover **after** your interior is final, or regenerate the template.
:::

## Do it, step by step

::: step 1. Open the cover calculator
Open the KDP cover calculator and template generator.

**You know it worked when** the tool opens.
:::

::: step 2. Enter details
Enter binding, ink, paper, trim size and the final page count.

**You know it worked when** the tool shows spine width.
:::

::: step 3. Download the template
Download the PDF and PNG template.

**You know it worked when** files are saved.
:::

::: step 4. Design on top
Place the template as the bottom layer and design the front, spine and back.

**You know it worked when** all parts fit the guides.
:::

::: step 5. Hide the template and export
Hide the template layer and export the PDF.

**You know it worked when** the Previewer accepts it.
:::

## If something goes wrong

- **Spine text off-centre:** check the page count.
- **Barcode area blocked:** keep it clear.
- **Page count changed:** regenerate the template.

::: checklist Paperback cover

- Template made with my final page count
- Bleed, safe areas and barcode area respected
- Spine text only if 79+ pages
- PDF with embedded fonts
  :::

::: assignment note Your template
Generate your template and write its full width, height and spine width.
:::
