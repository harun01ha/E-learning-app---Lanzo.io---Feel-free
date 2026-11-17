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
verifyNotes: "Build workflow is ours and tool-agnostic. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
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

::: step 1. Paste the build prompt
Open the builder and paste it.

**You know it worked when** a first version appears.
:::

::: step 2. Test with fake data
Click through every screen.

**You know it worked when** a list of bugs exists.
:::

::: step 3. Fix one bug at a time
Describe each bug in a short request.

**You know it worked when** each bug is fixed.
:::

## If something goes wrong

- **AI stuck:** simplify the request.
- **App breaks after a change:** revert to the last version.
- **Never use real customer data in tests.**

::: checklist Before you continue

- My app's main task works from start to finish
- I removed anything I didn't ask for
- I saved a working version
  :::

::: assignment note Main task working
Build until a test user can sign up, answer setup questions and complete the main task twice. Note how many credits you used.
:::
