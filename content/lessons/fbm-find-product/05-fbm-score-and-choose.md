---
slug: fbm-score-and-choose
title: "Score your ideas and choose one product (and why we don't start with reselling)"
summary: Put your shortlist through one scoring sheet and both profit tabs, understand why reselling other brands is a poor first step, and pick the product you'll take to suppliers.
outcome: You've chosen one product that scored best, meets the profit guidelines with FBM, and passed every check.
estMinutes: 35
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Reselling risks (brand gating, authenticity complaints, invoices required) as described in the FBA route's private label, wholesale and arbitrage lesson and Amazon's restricted products guidance. Scoring weights and profit guidelines (20% margin, 100% ROI) are this course's guidelines. Checked 2026-11-06.  Steps added 2026-11-17; Seller Central and Amazon calculator screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon Seller Forums: Navigating restricted products",
      url: "https://sellercentral.amazon.com/seller-forums/discussions/t/b3c4a381-a79f-48ee-b375-439ef389654c",
      note: Brand and category approvals,
    }
---

::: why
After all that research, it's tempting to pick the idea you like most. A simple score keeps the choice honest, and the profit sheet has the final word.
:::

## Why not resell other brands?

Some sellers buy branded products in bulk (wholesale) or from shops (arbitrage) and resell them on Amazon. It looks easier because the product and listing already exist. For a first business we don't start there:

- **Brand approval:** many brands are gated, and you need invoices from approved suppliers to sell them.
- **Authenticity complaints:** a brand can report you, and with weak paperwork your account is at risk.
- **Price wars:** you share one listing with every other reseller, and the cheapest offer often wins.
- **Nothing to build:** you don't own the brand, the listing or the reviews.

Your own brand takes longer to start, but everything you build is yours. That's what this route teaches.

## The scoring sheet

Score each idea that passed every check from 1 (weak) to 5 (strong):

| Factor                    | Weight | What a 5 looks like                           |
| ------------------------- | :----: | --------------------------------------------- |
| FBM profit (margin)       |   3    | 30% or more after ads                         |
| Shipping gap vs FBA       |   2    | FBM costs clearly less than the FBA fee       |
| Demand                    |   2    | Steady sales across several page-one products |
| Room to compete           |   2    | Several top products with few reviews         |
| FBM accepted in the niche |   1    | Several seller-shipped offers on page one     |
| A problem you can fix     |   1    | A clear, repeated complaint                   |
| Easy to pack and ship     |   1    | One box, tough, no special handling           |

**Total = score × weight, added up.** These weights are this course's guidelines.

::: diagram split What decides the score (weights)

- FBM profit :: 3
- Shipping gap vs FBA :: 2
- Demand :: 2
- Room to compete :: 2
- FBM accepted :: 1
- A problem you can fix :: 1
- Easy to pack and ship :: 1
  Caption: Profit counts three times. Then the winner must pass 20% margin after ads and 100% ROI.
  :::

## Choose

1. Rank your ideas by total score.
2. Check the top idea against the profit guidelines: **20% margin after ads** and **100% ROI** with FBM.
3. If it passes, that's your product. If not, try the next one.
4. If none pass, go back to idea collection. That's normal, and cheaper than choosing a weak product.

## Do it, step by step

::: step 1. Build the scoring tab
Add a tab named "Score". In A1 to B1 type: Factor, Weight. In A2 to A8 type the seven factors and in B2 to B8 the weights: 3, 2, 2, 2, 1, 1, 1. In C1, D1 and E1 type the names of your three best ideas.

**You know it worked when** the seven factors, their weights and three idea names are there.
:::

::: step 2. Score each idea from 1 to 5
For every idea and every factor type a score of 1 to 5 in C2:E8, using the "What a 5 looks like" column. Use your numbers from earlier lessons for profit, shipping gap, demand and competition.

**You know it worked when** every cell from C2 to E8 holds a number between 1 and 5.
:::

::: step 3. Add the totals
In A9 type "Total". In C9 type `=SUMPRODUCT($B$2:$B$8,C2:C8)` and copy it right to D9 and E9. The most a product can score is 60.

**You know it worked when** a test idea scored 4, 3, 4, 3, 3, 2, 5 gives a total of 42.
:::

::: step 4. Test the winner against the profit rules
Open your FBM tab with the winner. In a cell type `=IF(AND(L2>=0.2,M2>=1),"Passes","Fails")`, using your margin and ROI cells.

**You know it worked when** the cell shows Passes or Fails for the top idea.
:::

::: step 5. Choose and write it down
If the top idea passes, write "Chosen product" with its total score, margin, ROI and shipping gap. If it fails, try the next idea, or go back to collecting ideas.

**You know it worked when** there is a single chosen product written with its four numbers, or a note that you are going back to find more ideas.
:::

## If something goes wrong

- **Two ideas tie.** Pick the one with the higher margin score.
- **You keep wanting to change scores.** Write why you like your favourite, then leave the scores alone and trust the sheet.
- **No idea passes.** That's normal. Go back to the ideas lesson. It's cheaper than starting with a weak product.

::: callout tip
If your top idea makes more with FBA than FBM, that's useful to know. You can still sell it, through our Amazon FBA route or later as a hybrid (the "Prime, FBA and your second product" phase).
:::

::: callout mistake
Don't change the scores until your favourite wins. If you notice you want to, write down why you like it, then trust the sheet.
:::

::: check Why doesn't this route start with reselling other brands?

- [ ] It's illegal :: It's legal with the right paperwork.
- [x] Brand approval, authenticity complaints, price wars, and nothing of your own to build :: Right. Your own brand takes longer, but it's yours.
      :::

::: check None of your ideas pass 20% margin after ads and 100% ROI. What now?

- [ ] Pick the best one anyway :: A weak product costs more than more research.
- [x] Go back to collecting ideas :: Right. That's normal, and cheaper than choosing a weak product.
      :::

::: checklist My choice

- I know why this route doesn't start with reselling
- I scored every idea that passed the checks
- My top idea meets 20% margin and 100% ROI with FBM
- I wrote my chosen product and its key numbers
  :::

::: assignment note My product
Write your chosen product, its total score, its FBM margin and ROI, its shipping gap against FBA, and the complaint you'll fix.
:::
