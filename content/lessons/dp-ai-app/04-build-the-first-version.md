---
slug: build-the-first-version
title: Build the first version
summary: Build your app with an AI builder step by step, test after every change, and fix problems in small requests so you don't burn credits or break what works.
outcome: You have a working first version of your app's main task, without payments yet.
estMinutes: 45
difficulty: medium
estCostText: Builder plan (free to start)
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Build workflow is ours and tool-agnostic. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources: []
---

::: why
The first generation is the easy part. The next 20 changes decide whether you end up with a solid app or a tangle the AI can't fix. Small steps and constant testing make the difference.
:::

## Step by step

1. **Paste your app plan** and let the builder create the first version.
2. **Look at every screen.** Write down what's wrong or missing. Don't fix yet.
3. **Remove what you didn't ask for** first: sample reviews, fake user counts, extra pages.
4. **Fix one thing per request.** "On the main screen, the Save button doesn't store the meal. Fix only this."
5. **Test after each change**, including things that worked before.
6. **Save a version** (most builders have version history) whenever things work well.

## Good requests vs bad requests

| Bad              | Good                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| "Make it better" | "Make the text on the main screen larger and the button green"              |
| "Fix everything" | "When I log out and back in, my saved meals disappear. Fix only this"       |
| "Add AI"         | "Add a button that suggests 3 dinner ideas using the foods the user ticked" |

## When the AI gets stuck

- If two tries don't fix it, **roll back** to the last working version and describe the problem differently.
- Ask the builder to **explain** what it changed before trying again.
- Simplify: remove the feature from version 1.

## Test with fake data only

Use made-up test accounts and data while building. Never put real customer information into a test app.

::: callout warning
If your app uses AI features that call outside AI services, each use may cost credits or money. Set limits (for example, a few AI suggestions per user per day) before real users arrive.
:::

## Do it, step by step

::: step 1. Generate and review

1. Paste your app plan and the build prompt into your builder and wait for the first version.
2. Click through every screen and write a numbered list of what's wrong or missing; don't fix anything yet.
3. Mark anything you didn't ask for, like sample reviews, fake user counts or extra pages.

**You know it worked when** you have a numbered list of problems.
:::

::: step 2. Remove extras, then fix one thing at a time

1. First request: "Remove the reviews section and the user count on the home page. Change nothing else."
2. Then fix your list top to bottom, one problem per request, using the "good request" style from the table.
3. After each change, test the main task again from sign-up to the end, not just the part you changed.

**You know it worked when** every item on your list is fixed or moved to version 2.
:::

::: step 3. Save working versions

1. Open the builder's version history (often a clock or history icon) after each fix that works.
2. Name or note the version, for example "v0.3 main task works".
3. If two tries don't fix a problem, restore the last working version and describe the problem differently.

**You know it worked when** you have at least one saved version where the main task works.
:::

::: step 4. Test the full task with a fake user

1. Create a test account with a made-up email, for example test1@yourdomain.com.
2. Sign up, answer setup questions and complete the main task twice, then log out and back in to check data stayed.
3. Write how many credits the build used so far and set a daily limit on any AI feature (for example 5 uses per user per day).

**You know it worked when** a fake user completes the main task twice and data survives logging out.
:::

## If something goes wrong

- **The AI keeps breaking other parts:** roll back and ask it to explain its change before trying again.
- **Credits running low:** stop adding features; finish the main task only.
- **A feature won't work after 2 tries:** move it to the version 2 list.
- **Real customer data in testing:** delete it and use only made-up data.

::: checklist Before you continue

- My app's main task works from start to finish
- I removed anything I didn't ask for
- I saved a working version
  :::

::: assignment note Main task working
Build until a test user can sign up, answer setup questions and complete the main task twice. Note how many credits you used.
:::
