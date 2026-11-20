---
slug: yt-script-to-shot-list
title: "From script to shot list: plan every clip before you generate"
summary: Turn your two-column script into a numbered shot list with clip lengths, shot types, prompts and models, so you generate only what you need and chain clips into scenes.
outcome: You have a complete shot list for your video with lengths, prompts and model choices.
estMinutes: 90
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Higgsfield short film pipeline (29 Jul 2026): break script into scenes then shots (a 2-minute short runs 15 to 25 shots), map characters and locations, storyboard before generating, generate the hardest shot first, lock settings per scene, chain clips by last frame. Clip lengths in Flow (4-15 s) and Higgsfield (up to 30 s). Narration pace 140-160 words per minute (the Make your first video phase, our estimate). Shot list format is ours. Checked 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Higgsfield: AI short film pipeline",
      url: "https://higgsfield.ai/blog/ai-short-film-pipeline",
      note: "Breaking a script into scenes and shots",
    }
---

::: why
Random prompting is the most expensive way to make a video. A shot list tells you exactly how many clips you need, how long each is and what it shows, so every credit goes to a shot you'll use.
:::

## Step 1: time your script

Using your voiceover (or about **150 words a minute**, our estimate), note the start time of each script line. A 10-minute video has about 600 seconds to fill.

## Step 2: decide the visual for each moment

From the "Make your first video" phase, each line already has a type: stock, screen recording, graphic, AI image or AI video. Now give **AI video** lines a length:

- Most AI clips: **4 to 8 seconds**
- Key moments: up to 10 to 15 seconds
- Long scenes: **several short clips** chained, not one long one

## Step 3: build the shot list

| #   | Time | Script line                 | Visual type     | Shot (size, angle, movement) | Length | Prompt (short)                               | Model                   | Status     |
| --- | ---- | --------------------------- | --------------- | ---------------------------- | ------ | -------------------------------------------- | ----------------------- | ---------- |
| 1   | 0:00 | "Two thousand years ago..." | AI video        | Wide, aerial, slow push-in   | 8 s    | Roman road under construction, misty morning | Omni Flash              | To do      |
| 2   | 0:08 | "...an engineer mixed..."   | AI video        | Close-up, static             | 6 s    | Hands mixing ash into mortar                 | Omni Flash, start frame | To do      |
| 3   | 0:14 | "...volcanic ash"           | AI image + zoom | Extreme close-up             | 5 s    | Volcanic ash texture                         | Nano Banana             | To do      |
| 4   | 0:19 | "It's still there today"    | Stock           | Wide, static                 | 5 s    | (Pexels: Appian Way)                         | —                       | Downloaded |

## How many clips does a minute need?

With a new visual every 3 to 8 seconds, a minute needs about **8 to 20 visuals**. If **a quarter** of them are AI video clips, that's 2 to 5 AI clips per minute, or **20 to 50 for a 10-minute video**. Most videos need fewer: use AI images with motion and stock where they work.

## Step 4: group by scene

Group shots that share a **location, character and light**. For each scene:

- Make the **reference images** once (lesson 7)
- **Lock** the style, light and camera words for the whole scene
- Generate the **hardest shot first**. If it works, the others usually follow; if it doesn't, rethink the scene before spending more

## Step 5: plan the chains

Mark shots that must **flow into each other** (the same action continuing). Those will use the last frame of one as the start frame of the next.

## Step 6: generate in batches

- Do all shots of one scene in one session, with the same settings
- Draft at **low resolution** first, then make final versions only of approved shots (lesson 9)
- Update the **Status** column: to do, draft OK, final, in edit

## Do it, step by step

::: step 1. Time your script

1. Read the script aloud with a phone timer, or record it and check the length.
2. Write the time of each section, for example "Hook 0:00 to 0:25".
3. Add up the total; about 150 words make one minute.

**You know it worked when** each section has a start time and duration.
:::

::: step 2. Decide the visual per moment

1. Go through the script line by line and mark each moment: stock, screen recording, graphic, AI image or AI clip.
2. Use AI clips only where motion adds meaning.
3. Aim for a new visual every 5 to 8 seconds.

**You know it worked when** every moment has a visual type.
:::

::: step 3. Build the shot list

1. In Google Sheets, create columns: Shot, Script line, Type, Prompt, Seconds, Model, Status.
2. Add a row for every AI image and AI clip.
3. Number shots in order, for example S01, S02.

**You know it worked when** each AI shot has a row with a number.
:::

::: step 4. Group by scene

1. Sort or colour the rows by scene.
2. Write the style, light and camera words once at the top of each scene.
3. Copy them into every prompt in that scene.

**You know it worked when** each scene has its own words.
:::

::: step 5. Plan the chains

1. Mark which clips start from the last frame of another clip.
2. Write "from S04 last frame" in the Prompt column.
3. Generate chained clips in order.

**You know it worked when** chains are marked in the sheet.
:::

::: step 6. Generate in batches

1. Generate one scene at a time at draft quality.
2. Update the Status column: draft, approved, final.
3. Make finals only for approved drafts.

**You know it worked when** the first scene has approved clips.
:::

## If something goes wrong

- **Too many AI clips:** replace some with stills and slow zooms.
- **Scenes look different:** reuse the same scene words.
- **Script changed after the shot list:** update the list before generating more.
- **Credits running out:** generate hero shots first and fill the rest with stock.

::: callout tip
Put the shot list in a spreadsheet next to your sources log. When the video is done, you have a full record of every visual, its prompt and its licence.
:::

::: callout mistake
Generating clips while editing, one at a time, "as you go". You lose consistency between shots and spend far more credits.
:::

::: checklist Shot list

- Script timed
- Every AI video moment has a length and shot description
- Shots grouped by scene with locked style
- Hardest shot of each scene marked
- Chains planned
  :::

::: assignment note Your shot list
Build the full shot list for your first video. Count the AI video clips and their total seconds; you'll need it in the next lesson.
:::
