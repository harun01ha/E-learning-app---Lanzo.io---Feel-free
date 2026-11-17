---
slug: yt-camera-lighting-words
title: Camera, lens and lighting words cheat sheet
summary: Learn the camera, lens, movement and lighting words that AI video models understand, what each one looks like on screen, and when to use it in a faceless video.
outcome: You can choose the right shot size, movement and lighting for each AI clip and write it in words the model understands.
estMinutes: 45
difficulty: easy
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Standard film terminology. Gemini Omni prompting (Google blog 19 May 2026; AI Studio docs) recommends describing camera movement, angle and framing; Flow camera controls (pan, tilt, zoom, tracking); Higgsfield Cinema Studio offers camera bodies, lenses, aperture, 30+ movement presets (use one per shot), lighting presets and tempo (Higgsfield 4.0 guide 27 Oct 2026). Usage advice is ours. Checked 2026-11-07.  Steps added 2026-11-17; YouTube and YouTube Studio screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Higgsfield: Cinema Studio 4.0 complete guide",
      url: "https://higgsfield.ai/blog/cinema-studio-4-0-complete-guide",
      note: "Camera, lens and movement settings, one movement per shot",
    }
  - {
      label: "Google AI Studio: Generate and edit videos with Gemini Omni Flash",
      url: "https://aistudio.google.com/docs/omni",
      note: "Describe camera movement, lighting and mood",
    }
---

::: why
Models were trained on film, so they understand film words. "Slow dolly in, close-up, golden hour" gives you a far more controlled shot than "nice cinematic video". This sheet is your vocabulary.
:::

## Shot size: how much we see

| Word                                 | What it shows                             | Use it for                         |
| ------------------------------------ | ----------------------------------------- | ---------------------------------- |
| **Extreme wide / establishing shot** | A whole landscape or city                 | Opening a section, showing "where" |
| **Wide shot**                        | A full person and their surroundings      | Context, action                    |
| **Medium shot**                      | A person from the waist up                | People doing things                |
| **Close-up**                         | A face or an object filling the frame     | Emotion, important details         |
| **Extreme close-up / macro**         | A tiny detail (an eye, a coin, a texture) | Reveals, texture, tension          |

## Angle: where the camera is

- **Eye level:** neutral, natural
- **Low angle:** looking up, makes the subject feel big or powerful
- **High angle:** looking down, makes it feel small
- **Top-down / overhead:** directly above; great for maps, desks and hands
- **Over-the-shoulder:** behind a character, looking at what they see
- **POV (point of view):** what a character sees
- **Aerial / drone:** high above, often moving

## Movement: how the camera moves

| Word                          | On screen                  | Feels                             |
| ----------------------------- | -------------------------- | --------------------------------- |
| **Static**                    | Camera doesn't move        | Calm, observational               |
| **Push in / dolly in**        | Moves toward the subject   | Focus, tension, "look at this"    |
| **Pull out / dolly out**      | Moves away                 | Reveal, ending                    |
| **Pan left / right**          | Turns side to side         | Following, scanning a scene       |
| **Tilt up / down**            | Turns up or down           | Revealing height                  |
| **Tracking / following shot** | Moves alongside a subject  | Energy, journey                   |
| **Orbit / arc**               | Circles around the subject | Showing an object or person fully |
| **Crane up / down**           | Rises or lowers            | Big reveals                       |
| **Handheld**                  | Slight shake               | Realism, urgency                  |
| **Slow motion**               | Slower action              | Drama, detail                     |

**One movement per shot.** Mixing "pan left while pushing in and orbiting" confuses models. Higgsfield's own guide gives the same advice.

## Lens and focus

- **Wide-angle lens:** more of the scene, a bit of distortion; landscapes and rooms
- **Telephoto / long lens:** flattens the background; distant subjects
- **Shallow depth of field / blurred background (bokeh):** subject sharp, background soft; close-ups
- **Deep focus:** everything sharp; landscapes
- **Macro:** extreme close detail

## Lighting words

| Word                            | Look                                       |
| ------------------------------- | ------------------------------------------ |
| **Golden hour**                 | Warm, low sun, long shadows                |
| **Blue hour**                   | Cool blue light just after sunset          |
| **Overcast / soft daylight**    | Even, gentle, no harsh shadows             |
| **Harsh midday sun**            | Strong contrast, short shadows             |
| **Candlelight / firelight**     | Warm, flickering, dark surroundings        |
| **Backlit / silhouette**        | Light behind the subject                   |
| **Rim light**                   | A thin bright outline around the subject   |
| **Volumetric light / god rays** | Visible beams through dust, fog or windows |
| **Moody low-key lighting**      | Mostly dark with a few bright areas        |
| **Neon / practical lights**     | Coloured lights visible in the scene       |

## Style words

Realistic documentary, cinematic, 35mm film, 16mm film grain, 1950s newsreel, watercolour illustration, oil painting, claymation, stop motion, paper cut-out, low-poly 3D, isometric 3D, anime-inspired. Pick **one** style per channel or series, and write it in your brand style page.

## In tools with settings

Higgsfield's Cinema Studio and Flow's camera controls let you **choose** some of these as settings instead of writing them. When a setting exists, **use the setting** and leave that part out of your prompt, so they don't conflict.

## Do it, step by step

::: step 1. Copy the cheat sheet
Copy the shot size, angle, movement, lens, lighting and style words into a note called "Camera words".

**You know it worked when** the note holds the six lists.
:::

::: step 2. Pick words for your style
Choose two words from each list that fit your channel and write them as your default camera line.

**You know it worked when** your default line is one sentence.
:::

::: step 3. Test one shot with and without
Generate the same prompt with and without the camera words at draft quality.

**You know it worked when** you can see a clear difference.
:::

::: step 4. Add the words to your style sheet
Save the default line in your brand style page.

**You know it worked when** the line is saved.
:::

## If something goes wrong

- **The clip ignores the movement:** use one movement only.
- **Look is inconsistent:** repeat the same words every time.

::: callout tip
Watch 2 minutes of a documentary in your niche with the sound off and name each shot: size, angle, movement, light. You'll build your eye fast.
:::

::: callout mistake
Writing "cinematic, epic, 8K, masterpiece, ultra-detailed" in every prompt. These words add little. Specific camera and light words do the work.
:::

::: checklist Camera vocabulary

- I can name five shot sizes
- I know the main camera movements and use one per shot
- I can describe light with specific words
- I've chosen one style for my channel
  :::

::: assignment note Upgrade your prompts
Go back to your prompt library and add a specific shot size, one camera movement and a lighting description to every prompt.
:::
