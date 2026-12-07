---
slug: kdp-best-sellers-rank
title: "Best Sellers Rank: what it tells you and what it doesn't"
summary: Learn how to read a book's Best Sellers Rank (BSR), how to use it to check if a type of book sells, and its limits.
outcome: You can use BSR to judge whether similar books sell, without over-trusting it.
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "KDP Sales Ranking (G201648140): rank relative to other books' customer activity; recent activity weighted more, full history considered; updated at least daily, changes can take up to 2 days; each format has its own BSR; Amazon says rank is not an accurate way to track activity or compare across categories; free promo downloads don't count toward paid lists. BSR thresholds (50,000 / 200,000 in Books on Amazon.com) are our rough guidelines; BSR-to-sales calculators are third-party estimates. Checked 2026-11-07.  Steps added 2026-11-17; Amazon and KDP screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon KDP: Sales ranking",
      url: "https://kdp.amazon.com/en_US/help/topic/G201648140",
      note: "How Amazon describes BSR and its limits",
    }
  - {
      label: "Self-Publishing Titans: Free tools (BSR calculator)",
      url: "https://www.selfpublishingtitans.com/pricing?tab=month",
      note: "Third-party BSR to sales estimate",
    }
---

::: why
BSR is the only free number Amazon shows that hints at sales. Read correctly, it stops you making a book nobody buys. Read wrongly, it makes you chase numbers that change every day.
:::

## Where to find it

You found it in your quick win: on a book page, under **Product details**, the **Best Sellers Rank**. The first number is the rank in all books in that store, the others are ranks in smaller categories, and **lower is better**.

## How Amazon describes it

- The rank compares a book's **customer activity with other books**. Recent sales count more, but the history counts too.
- It updates **at least once a day**, and changes can take up to two days to show.
- **Each format has its own rank**: the ebook, paperback and hardcover of the same book differ.
- Amazon says rank is **not an accurate way to track sales** or to compare books in different categories.

## How to use it in research (our guidelines)

Look at the **top 10 to 20 results** for a search, ignoring ads. For Amazon.com, in "Books":

| BSR range           | Rough meaning                                  |
| ------------------- | ---------------------------------------------- |
| Under 50,000        | Selling regularly, likely several copies a day |
| 50,000 to 200,000   | Selling some copies most weeks                 |
| Above about 500,000 | Rarely selling                                 |

A good sign: **several books** (not just one bestseller) on the first page with BSR under about 100,000.

These are our rough guidelines from how BSR behaves, not Amazon numbers.

::: diagram flow How to read a Best Sellers Rank (Amazon.com Books)

- Under 50,000 :: likely several copies a day
- 50,000 to 200,000 :: some copies most weeks
- Above about 500,000 :: rarely selling
  Caption: Our rough guidelines. A good sign: several page-one books under about 100,000.
  :::

## BSR to sales calculators

Free tools (for example the BSR calculator from Self-Publishing Titans) turn a rank into an estimated number of sales a day. They're **estimates**. Different tools give different numbers. Use them to compare books, not to plan income.

## The limits

- One rank is a **snapshot**. A book at #5,000 today might be at #300,000 next week. Check a few times, or use a tool that shows rank history.
- A big promotion or ad push can make a rank look better than normal sales.
- A good rank shows that people buy that **book**, not that they'll buy **yours** (lesson 6).

## Do it, step by step

::: step 1. Find a rank
Open amazon.com, search one of your topic ideas in **Books**, and open the first non-sponsored result. Scroll to **Product details** and find Best Sellers Rank.

**You know it worked when** you see a line like "#16,025 in Books".
:::

::: step 2. Collect ten ranks
Do the same for the top 10 non-sponsored results. In your research sheet add the ten ranks in column C of a new tab "BSR", one per row, with the book title in column A.

**You know it worked when** column C has ten numbers (type them without commas).
:::

::: step 3. Count the strong ones
In a cell type `=COUNTIF(C2:C11,"<100000")` and in another `=MEDIAN(C2:C11)`.

**You know it worked when** the first cell shows how many books are under 100,000, and you can say if it's 3 or more (a good sign).
:::

::: step 4. Check a second day
Open the same ten books again the next day and note the new ranks in column D. Compare.

**You know it worked when** you can see how much ranks moved, and know that one reading is not enough.
:::

::: step 5. Try a free calculator
Search "BSR calculator" and open a free one. Type a rank of 30,000 and read the estimate. Write the number and the name of the tool, and note that other tools give other numbers.

**You know it worked when** you have one estimate with a note that it is only a guess.
:::

## If something goes wrong

- **Ranks are all over 500,000.** The topic may sell little. Try a related, more popular one.
- **One book has a very low rank and the rest are high.** That is one strong book, not a strong topic. Look at the median and the count.

::: callout mistake
Making a book because one competitor has a great rank. If the other 19 results are above #500,000, buyers are choosing that one brand, not the topic.
:::

::: check One book on page one has a great BSR, the other 19 are above #500,000. Good idea?

- [ ] Yes, one book shows the topic sells :: Buyers are choosing that one book, not the topic.
- [x] No: look for several page-one books under about #100,000 :: Right. One rank is just one book.
      :::

::: check What does Amazon say BSR is not?

- [x] An accurate way to track sales :: Right. Use it to compare, and check a few times.
- [ ] Updated daily :: It does update at least once a day.
      :::

::: checklist Reading BSR

- I can find BSR on a book page
- I know lower is better and each format has its own rank
- I check the first page, not just one book
- I treat calculators as estimates
  :::

::: assignment note Rank check
Search one of your topic ideas on Amazon. Write down the BSR of the first 10 non-ad results and count how many are under 100,000.
:::
