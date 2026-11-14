---
slug: reading-meta-ads-manager
title: "Meta: reading Ads Manager"
summary: Learn the handful of columns that matter, in the order a sale happens, and practise on a sample report.
outcome: You have set up your Ads Manager columns and correctly read a sample report.
estMinutes: 25
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-04-26
sources:
  - { label: Original lesson, note: Written for this course }
---

::: why
Ads Manager shows dozens of numbers. Beginners stare at the wrong ones (likes, reach) and make bad decisions. Read the numbers in the order a sale happens, and you'll see exactly **where** people drop off: at the video, at the product page or at checkout.
:::

## The columns, in the order a sale happens

Create a custom column set (**Columns → Customise columns**) with these, and save it as "Test":

| Column                        | What it means                         | Tells you about                   |
| ----------------------------- | ------------------------------------- | --------------------------------- |
| Amount spent                  | Money spent                           | -                                 |
| Impressions                   | Times your ads were shown             | -                                 |
| CPM                           | Cost per 1,000 impressions            | How expensive the audience is     |
| Link clicks                   | Clicks to your store                  | The video                         |
| CTR (link click-through rate) | Link clicks ÷ impressions             | **The video and hook**            |
| CPC (cost per link click)     | Spend ÷ link clicks                   | The video                         |
| Landing page views            | Clicks where the page actually loaded | Page speed                        |
| Adds to cart                  | Visitors who added the product        | **The product page and price**    |
| Checkouts initiated           | Visitors who started checkout         | Shipping cost, trust              |
| Purchases                     | Completed orders                      | **Checkout and trust**            |
| Cost per purchase             | Spend ÷ purchases                     | Compare with your BE              |
| Purchase ROAS                 | Purchase value ÷ spend                | Compare with your break-even ROAS |

## Practise on a sample report

These are **made-up numbers** for practice, with break-even cost per purchase (BE) of $21 and target $14.

| Ad               | Spent | Link CTR | CPC   | Adds to cart | Purchases | Cost per purchase |
| ---------------- | ----- | -------- | ----- | ------------ | --------- | ----------------- |
| A: problem hook  | $42   | 0.4%     | $2.80 | 1            | 0         | -                 |
| B: show-it hook  | $45   | 1.6%     | $0.70 | 9            | 3         | $15.00            |
| C: question hook | $38   | 1.4%     | $0.85 | 6            | 0         | -                 |

How to read it:

- **Ad A:** very low CTR and expensive clicks. The video doesn't stop people. It has spent 2 × BE with no purchase: **turn it off** (see "Budget and stop rules before you spend").
- **Ad B:** good CTR, cheap clicks, and a cost per purchase of $15, below BE and close to target. **Keep it running** and don't touch it.
- **Ad C:** good clicks and adds to cart, but no purchases yet after $38. Close to 2 × BE ($42). Something happens at checkout (shipping cost? trust?). Check checkout on your phone. If it reaches $42 with no purchase, turn it off.

::: callout tip
Use the **date range** carefully. Look at "Today" for problems, but decide with "Last 3 days" or "Last 7 days". One day is too little data.
:::

::: callout warning
Meta's numbers and Shopify's numbers won't match exactly. Meta can count a purchase days after someone saw the ad, and some visitors aren't tracked (cookies, privacy settings). Your **real** sales are in Shopify. Use Meta to compare ads with each other; use Shopify for money.
:::

::: callout mistake
Don't judge an ad by likes, comments or reach. A funny video can get thousands of likes and zero sales.
:::

::: assignment note Read the report
Create the "Test" column set in Ads Manager. Then, for the sample report above, write in your own words what you'd do with each ad and why. Write which column would tell you if your product page has a problem.
:::
