---
slug: yt-video-prompt-formula
title: "The prompt formula, with copy-ready templates for faceless niches"
summary: Learn a reliable structure for AI video prompts (subject, action, setting, camera, lighting, style, sound, timing and what not to show), how it differs for images, edits and references, and use ready templates for common faceless niches.
outcome: You can write a clear video prompt for any shot and you have a template library for your niche.
estMinutes: 75
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Google AI Studio Gemini Omni docs: describe camera, lighting and mood; say 'single continuous shot' or 'no scene cuts' to avoid extra shots; negatives as plain statements ('No dialogue'); timing with 'After 3 seconds' or [0-3s]; give exact words for on-screen text; keep edit prompts simple and add 'Keep everything else the same'; tags for first/last frame and references; 16:9 or 9:16. Google blog Gemini Omni (19 May 2026): state duration, aspect ratio, frame rate, camera work, sequence and timing, and what not to show. Flow Help (16353334): be specific about subject, action, environment, lighting and style; refer to provided ingredients; Gemini can help write prompts. Higgsfield Cinema Studio 4.0 guide (27 Oct 2026): subject, setting, action, sequence in short sentences in order; don't repeat settings in prose; avoid conflicts; fit action to duration; long form uses labelled sections incl. timed shots and 'positive locks'. Popcorn help: style keywords first for consistency. Templates are ours. Checked 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Google AI Studio: Generate and edit videos with Gemini Omni Flash",
      url: "https://aistudio.google.com/docs/omni",
      note: "Google's own prompting guidance for Omni",
    }
  - {
      label: "Google Flow Help: Create videos in Google Flow",
      url: "https://support.google.com/flow/answer/16353334",
      note: Prompt tips inside Flow,
    }
  - {
      label: "Higgsfield: Cinema Studio 4.0 complete guide",
      url: "https://higgsfield.ai/blog/cinema-studio-4-0-complete-guide",
      note: "How Higgsfield recommends structuring prompts",
    }
  - {
      label: "Google: Introducing Gemini Omni",
      url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/",
      note: "Examples of timing, camera and 'what not to show' in prompts",
    }
---

::: why
The difference between a wasted generation and a usable clip is almost always the prompt. Video models need more than "a Roman soldier": they need to know what happens, where, how the camera moves, what it looks like and how long it lasts. A fixed formula makes your results predictable and your credits go much further.
:::

## The formula (9 parts)

Write your prompt in this order, in short, plain sentences:

1. **Subject:** who or what, with key details (age, clothing, material, colour)
2. **Action:** what happens, in the order it happens
3. **Setting:** where and when (place, era, time of day, weather)
4. **Camera:** shot size, angle and movement (lesson 4)
5. **Lighting:** source and mood ("soft morning light through fog")
6. **Style:** realistic documentary, 1950s film, watercolour, claymation, 3D render...
7. **Sound:** ambience, effects, music, or "no dialogue, no music"
8. **Timing and format:** length, "single continuous shot", aspect ratio
9. **What not to show:** "No text on screen. No modern objects."

You don't need all nine every time, but **subject, action, setting and camera** are almost always needed.

## A full example

> A Roman engineer in a plain wool tunic kneels beside a half-built stone road and presses volcanic ash into wet mortar with his hands. Around him, workers carry stones in the background. Rural Italy, 1st century, early morning with light mist. Slow push-in from a medium shot to a close-up of his hands. Soft golden sunlight from the left, gentle haze. Realistic historical documentary style, natural colours. Ambient sound of birds, distant hammering and wind; no dialogue, no music. Single continuous shot, 8 seconds, 16:9. No text on screen, no modern objects.

## Rules that save credits

- **One shot, one idea.** Two or three actions at most for an 8-second clip. Fit the action to the length.
- **Say "single continuous shot"** or "no scene cuts" if you want one shot. Otherwise some models add cuts.
- **Negatives in plain words:** "No dialogue", "No text", "No people in the background".
- **Exact words for text:** if you want text in the video, write the exact words in quotes. Better still, add text in your editor.
- **Don't contradict your settings.** If a tool has a camera or lighting setting (Higgsfield's Cinema Studio does), don't describe a different one in the prompt.
- **Timing:** "After 3 seconds, the door opens" or time ranges like "[0-3s] ... [3-8s] ...".

## Prompts for other jobs

**Image prompt** (for start frames and illustrations): drop action and sound; add composition and detail.

> Wide shot of a Roman stone road under construction, workers placing large stones, rolling green hills, early morning mist, golden light from the left. Realistic historical documentary still, natural colours, 16:9. No text, no modern objects.

**Animate an image** (image to video): describe **only the motion**; the image already sets the look.

> The mist drifts slowly to the right, workers continue placing stones, a bird flies across the sky. Slow push-in. Keep the style and composition of the image. 6 seconds, no dialogue.

**Edit a clip** (Flow or Higgsfield edit tools): one change per request.

> Change the time of day to sunset with orange light. Keep everything else the same.

**With references** (ingredients or elements): say what each reference controls.

> The man from image 1 walks along the road from image 2. Keep his face and clothing exactly as in image 1.

## Templates by niche (copy and fill in)

**History and documentary**

> [Person, era-correct clothing] [does action] in [place, year or century], [time of day, weather]. [Camera]. [Lighting]. Realistic historical documentary style, muted natural colours. Ambient sound of [sounds]; no dialogue, no music. Single continuous shot, [length], 16:9. No text, no modern objects.

**Science explainer**

> [Process, e.g. a red blood cell squeezing through a capillary], shown as [style: clean 3D render / claymation / glowing diagram]. [Camera, e.g. slow orbit]. Soft studio lighting on a dark background. Gentle ambient hum; no dialogue, no music. Single shot, [length], 16:9. No labels or text.

**Nature and travel facts**

> [Landscape or animal] [action] in [place], [season, time of day]. Aerial drone shot slowly descending toward [focus]. [Light]. Realistic nature documentary style, rich colours. Natural ambient sound of [wind, water, birds]; no music. Single continuous shot, [length], 16:9.

**Original stories (fiction you wrote)**

> [Character description, consistent details] [action, with emotion] in [setting]. [Camera, e.g. over-the-shoulder medium shot]. [Mood lighting]. [Style, e.g. 1970s film look with grain]. [Ambient sound]; no dialogue. Single continuous shot, [length], 16:9.

**How-to and product demos** (your own products only)

> Close-up of hands [doing the step] with [product] on a [surface]. Top-down shot, static camera. Bright, even daylight. Clean modern style. Soft sound of [action]; no music. Single shot, [length], 16:9. No text, no brand logos.

**Calm and ambient**

> [Peaceful scene], very slow camera drift to the [direction]. [Soft light]. [Style]. Gentle ambient sound of [rain, fire, waves]; no music, no voices. Single continuous shot, [length], 16:9. No people, no text.

## Let AI write your first draft prompts

> I'm making a faceless YouTube video. Here is one line of my script and the visual I want: [paste row from your two-column script]. My channel's visual style: [style from your brand page]. Write a video prompt for [model] using this structure: subject, action, setting, camera, lighting, style, sound, timing and format, what not to show. Keep it under 120 words and make it a single continuous shot of [X] seconds.

Then **edit it yourself**: the AI doesn't know your research (check clothing, objects and places against your facts).

## Do it, step by step

::: step 1. Pick one shot

1. Choose one line of your script that you marked A (AI clip) in your visuals plan.
2. Write what the viewer should see in one plain sentence.
3. Check the clip length the tool will make, usually 4 to 8 seconds.

**You know it worked when** you know the one moment you are prompting and its length.
:::

::: step 2. Fill the nine parts

1. Write one line each: subject, action, setting, camera, lighting, style, sound, timing and format, and what not to show.
2. Be concrete: "an old fisherman in a yellow raincoat" beats "a man".
3. Use your camera and lighting words from the next lesson for the camera and lighting lines.

**You know it worked when** nine lines are written for the shot.
:::

::: step 3. Join them into one prompt

1. Combine the lines into 3 to 6 sentences in the order subject, action, setting, camera, lighting, style.
2. Add "single continuous shot" and your negatives, such as "No text, no modern objects".
3. Read it aloud: if you stumble, simplify.

**You know it worked when** the prompt reads clearly aloud in 3 to 6 sentences.
:::

::: step 4. Fit the action to the length

1. Count the actions in the prompt. For 8 seconds keep 2 or 3 actions at most, for example "walks to the window, stops, looks out".
2. Remove anything that would need a second scene.
3. Generate at draft quality and check the timing.

**You know it worked when** the draft clip shows all the actions without rushing.
:::

::: step 5. Save it as a template

1. Copy the final prompt into a document called Prompt templates.
2. Mark in bold the words you'd change for another shot (subject, action, setting).
3. Add one template per common shot type in your niche.

**You know it worked when** you can make a new prompt by changing a few bold words.
:::

## If something goes wrong

- **The clip adds cuts:** add "single continuous shot, no scene cuts".
- **Text appears wrong or garbled:** remove text from the prompt and add it in your editor.
- **Too many ideas in one clip:** keep one shot, one idea.
- **The model ignores the style:** move the style words earlier in the prompt and repeat them in each prompt.

::: callout tip
Save every prompt that works in a "prompt library" document, with the model, settings and a screenshot. After a few videos, most of your prompts will be quick edits of saved ones.
:::

::: callout mistake
Writing long, poetic paragraphs with ten ideas. The model picks a few at random and you pay for the rest.
:::

::: checklist Prompt formula

- Subject, action, setting and camera in every video prompt
- Single continuous shot when I want one shot
- Negatives in plain words
- Action fits the clip length
- Different prompt types for images, animating, editing and references
- Prompt library started
  :::

::: assignment note Your prompt library
Write prompts for the 5 to 10 AI moments you marked in lesson 1, using the formula and your niche template. Save them in a prompt library document.
:::
