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
verifyNotes: "Click paths for ad tools change often. Steps were written from the platform's own concepts and, where a help page is linked, checked against its help snippets on 2026-11-17; anything that looks different in the tool should be followed from the platform's current help page."
sources:
  - { label: Original lesson, note: Written for this course }
---

::: why
Ads Manager shows dozens of numbers. Beginners stare at the wrong ones (likes, reach) and make bad decisions. Read the numbers in the order a sale happens, and you'll see exactly **where** people drop off: at the video, at the product page or at checkout.
:::

## Before you start

- **Your Test plan tab** with your break-even, target and stop rules.
- **Access to Ads Manager.** If your ads haven't run yet, you can still build the "Test" column set now and practise on the sample report.
- **15 minutes.**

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

## Set up your view

::: step 1. Make the "Test" column set

1. Open **Ads Manager** and go to the **Ads** level.
2. Click **Columns** and choose **Customise columns**.
3. Tick the twelve columns in the table above and untick the rest.
4. Click **Save as preset** and name it **Test**.

**You know it worked when** you can pick "Test" any time and see exactly those columns.
:::

::: step 2. Set the date range

1. Click the date picker and choose **Last 3 days** (or **Last 7 days** once the test is a week old).
2. Look at **Today** only to spot a problem, such as an ad that spends fast with no clicks.

**You know it worked when** you decide with at least three days of data.
:::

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

## Read your own report

::: step 3. Apply your stop rules once a day

1. Open Ads Manager at the same time every day, with the **Test** columns.
2. For each ad, write amount spent, link CTR, cost per purchase and purchases in your Test plan tab.
3. Compare with your stop rules **in dollars**. Turn an ad off only when a rule says so.
4. If an ad has good clicks and adds to cart but no purchases, check your checkout on your phone.

**You know it worked when** every decision you made today matches one of your written rules.
:::

## If something goes wrong

- **A column is missing.** Some columns only appear when the pixel has recorded that event. Check Test events first.
- **Meta shows more purchases than Shopify.** Meta can count a purchase days after someone saw the ad. Trust Shopify for money, Meta for comparing ads.
- **You want to change something after one bad day.** Don't. Wait for your stop rule.
- **Everything looks bad.** That is a result too. Follow your stop rules, and use the "Launch and read the numbers" phase to decide what to try next.

::: checklist Before you finish

- A saved column set named Test with the twelve columns
- I decide with at least three days of data
- Each ad is compared with my written stop rules
- I know which column points at the product page
  :::

::: assignment note Read the report
Create the "Test" column set in Ads Manager. Then, for the sample report above, write in your own words what you'd do with each ad and why. Write which column would tell you if your product page has a problem.
:::
