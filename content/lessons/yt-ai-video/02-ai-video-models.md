---
slug: yt-ai-video-models
title: "The models in plain words: which one for which shot"
summary: Understand the main AI video and image models available in Google Flow and Higgsfield in late 2026, what each is good at, what it costs, and how to pick one for each shot.
outcome: You have a model shortlist for your channel and a way to test them fairly.
estMinutes: 60
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Google Flow (Flow Help 16526234, 7 Nov 2026): current video models Omni Flash 1.2 (360p 1 cr/s, 720p 3 cr/s, up to 10 s free / 15 s subscribers, extend subscribers only) and Veo 3.1 Lite (4/6/8 s 720p, 10 cr; 5 for Ultra); Veo 3.1 Fast, Veo 3.1 Quality and Omni Flash 1.1 retire 5 Dec 2026; Veo Extend retired 5 Nov 2026; Nano Banana Pro default image model. Higgsfield (pricing explained 24 Oct 2026; aliteq Kling vs Seedance 7 Nov 2026; Higgsfield model ranking 20 Oct 2026, vendor source): Kling 3.0 720p 1.5 cr/s sound off, 2 cr/s with sound, up to 15 s, multi-shot; Seedance 2.5 480p 3 cr/s, 720p 7 cr/s, 1080p 16 cr/s, up to 30 s, needs Plus plan; Veo 3 Fast 8 s 720p ~22 cr; WAN multi-character long takes; Grok Imagine talking stills. Sora discontinued (OpenAI). Benchmarks: Tech Insider (Oct 2026) placed Gemini Omni Flash first on the Artificial Analysis video board in late Sep 2026. Strength summaries are reported, not our tests. Checked 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Google Flow Help: Manage your Flow credits",
      url: "https://support.google.com/flow/answer/16526234",
      note: "Current Flow models, costs and retirement dates",
    }
  - {
      label: "Higgsfield: Pricing explained",
      url: "https://higgsfield.ai/blog/higgsfield-pricing-explained",
      note: "Models on Higgsfield and credit costs (Oct 2026)",
    }
  - {
      label: "Aliteq: Kling vs Seedance on Higgsfield",
      url: "https://aliteq.com/kling-vs-seedance",
      note: "Independent cost and test comparison (Nov 2026)",
    }
  - {
      label: "Tech Insider: Best AI video generator 2026",
      url: "https://tech-insider.org/best-ai-video-generator-2026/",
      note: "Benchmark comparison of Gemini Omni, Veo 3.1 and Kling 3.0",
    }
---

::: why
"Which model should I use?" is the first question everyone asks. There's no single best one: each is better at certain shots and costs differently. Knowing the main families in plain words saves you from paying for the most expensive model when a cheaper one would do.
:::

## Two kinds of model

- **Image models** make still pictures. Cheap or free, fast. Use them for illustrations, thumbnails and **start frames** for video.
- **Video models** make moving clips, often with sound. They cost credits per second or per clip.

A good workflow often uses **both**: make the perfect still image first, then animate it (lesson 7).

## Google Flow models (November 2026)

| Model                          | What it's for                                                                                                                                                 | Cost in Flow                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Gemini Omni Flash 1.2**      | Google's newest video model. Strong quality, follows prompts well, can **edit** clips by conversation, keeps characters consistent, supports voice references | 1 credit/second at 360p, 3 credits/second at 720p. Up to 10 s free, 15 s with a subscription |
| **Veo 3.1 Lite**               | A cheaper, simpler Veo model: 4, 6 or 8-second clips at 720p                                                                                                  | 10 credits per clip (5 on Ultra)                                                             |
| **Nano Banana** (Pro, 2, Lite) | Google's **image** models inside Flow                                                                                                                         | Image generation in Flow is free                                                             |

**Retiring on 5 December 2026:** Veo 3.1 Fast, Veo 3.1 Quality and Omni Flash 1.1. Older tutorials still show them; use Omni Flash 1.2 or Veo 3.1 Lite instead.

In late September 2026, a public benchmark ranked Gemini Omni Flash **first** among video models for quality with audio (Tech Insider, citing Artificial Analysis). Benchmarks change monthly.

## Higgsfield models (October to November 2026)

Higgsfield is a platform that **hosts many companies' models**. The main ones for faceless videos:

| Model                              | Reported strengths                                                                  | Watch out                                                  | Example cost on Higgsfield                            |
| ---------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------- |
| **Kling 3.0** (Kuaishou)           | Low cost, up to 6 shots in one generation, good for character stories, cheap 4K     | Up to 15 s; may ignore a new background or format in tests | About 1.5 credits/s at 720p (sound off), 2 with sound |
| **Seedance 2.5** (ByteDance)       | Realism, up to 30 s, many references, extend and edit; powers **Cinema Studio 4.0** | Expensive; needs the **Plus** plan or higher               | About 3 credits/s at 480p, 7 at 720p, 16 at 1080p     |
| **Veo 3** (Google)                 | Landscapes, weather, lighting, big scenes                                           | Pricier per clip; same family as Flow                      | About 22 credits for 8 s at 720p (Veo 3 Fast)         |
| **WAN** (Alibaba)                  | Longer takes with several characters                                                | Check current version on the platform                      | Varies                                                |
| **Grok Imagine, Higgsfield Speak** | Talking heads and lip sync                                                          | Not needed for most faceless narration                     | Varies                                                |

**Sora:** OpenAI discontinued Sora (app in April 2026, API in September 2026). Ignore tutorials built on it.

Strengths above come from published tests and Higgsfield's own guides, not our own testing. **Test on your own shots.**

## Which model for which shot (our starting guide)

| Shot                                                      | Start with                                                   |
| --------------------------------------------------------- | ------------------------------------------------------------ |
| Landscapes, weather, cities from above                    | Gemini Omni Flash (Flow) or Veo                              |
| A still illustration that slowly comes alive              | Kling 3.0 (start frame), or Omni Flash with a Frame          |
| A short scene with people doing something simple          | Gemini Omni Flash or Kling 3.0                               |
| A realistic multi-shot scene, 15 to 30 seconds            | Seedance 2.5 / Cinema Studio                                 |
| The same character in many clips                          | Flow Ingredients or Higgsfield Soul ID + Elements (lesson 7) |
| Science or explainer animations (clay, 3D, diagram style) | Gemini Omni Flash (uses Gemini's world knowledge)            |

## Test fairly

1. Pick **3 typical shots** from your script.
2. Write **one prompt** per shot (lesson 3).
3. Run the same prompt in **2 or 3 models**, at **draft quality** (low resolution).
4. Score each on: matches the prompt, looks natural, fits your style, cost.
5. Choose **one main model** and one backup. Fewer models = more consistent videos.

## Do it, step by step

::: step 1. Pick three typical shots

1. From your key moments list, pick 3 shots that show up often in your videos: one atmosphere shot, one action shot and one close-up.
2. Write each in one sentence, for example "close-up of a bronze coin turning on a wooden table".
3. These are your test shots for every model.

**You know it worked when** three test shots are written down.
:::

::: step 2. Write one prompt per shot

1. Use the 9-part formula from the next lesson, or a short version: subject, action, setting, camera, lighting, style.
2. Save the 3 prompts in a document called Model test.
3. Use exactly the same prompt in every model so the test is fair.

**You know it worked when** three prompts are saved and won't change during the test.
:::

::: step 3. Run each in two or three models

1. In the tool(s) you can access, run every prompt at draft quality: low resolution (360p or 480p), one output, short length.
2. Note the credits each clip cost.
3. Download and name each clip by model and shot, for example kling_closeup.mp4.

**You know it worked when** you have 6 to 9 clips, each named by model and shot.
:::

::: step 4. Score the clips

1. Make a table with one row per clip and columns: matches the prompt, looks natural, fits your style, cost. Score each 1 to 5.
2. Watch each clip twice, once at full size and once small on your phone.
3. Add the totals per model.

**You know it worked when** one model has the highest total score.
:::

::: step 5. Choose a main and a backup model

1. Write the top model as your main model and the second as backup.
2. Add them to your brand style page with the resolution and settings you used.
3. Plan to re-run this test every 3 to 6 months, because models change fast.

**You know it worked when** two models are named on your style page with a retest date.
:::

## If something goes wrong

- **Results look similar:** choose the cheaper model.
- **A model isn't available in your country:** check the current list in the tool and use another.
- **One model wins only on one shot type:** use it for that shot type and the main model for the rest.
- **Credits ran out mid-test:** finish the test the next day with free credits; don't skip shots.

::: callout tip
Start in Google Flow with the free daily credits. Only add Higgsfield when you need something Flow can't do well for your shots.
:::

::: callout mistake
Always using the most expensive model "for quality". For a 5-second background shot, the cheaper model is often just as good.
:::

::: checklist Model choice

- I know image vs video models
- I know Flow's current models and the 5 December retirements
- I know the main Higgsfield models and that Seedance needs Plus
- I tested 3 shots in 2 or 3 models at draft quality
- One main model and one backup chosen
  :::

::: assignment note Your model test
Run the fair test on three shots from your script. Make a small table with your scores and the credits each test cost.
:::
