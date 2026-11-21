# Lanzo video factory

Free, offline tool that turns short text "specs" into finished vertical
videos (1080 x 1920, MP4) for TikTok, Instagram Reels and YouTube Shorts.
Claude writes the specs in batches and runs the tool; nothing here costs money.

- **Templates:** [Remotion](https://www.remotion.dev) (videos written in React).
  Free for individuals and companies of up to 3 people, so Lanzo qualifies today.
  A company license is needed once the team grows past 3.
- **Voice:** [Kokoro](https://github.com/thewh1teagle/kokoro-onnx), a free
  (Apache 2.0) AI voice that runs offline. About 28 English voices (US and UK).
- **Brand:** mascot poses, icon, sounds and fonts come straight from the app,
  so videos always match it.

The app itself does not use any of this: `tools/` has its own `package.json`
and is excluded from the app's lint, type check and build.

## Formats

| `kind`   | What it shows                                                     | Good for                            |
| -------- | ----------------------------------------------------------------- | ----------------------------------- |
| `hook`   | One big line, Lanzo pops in                                       | First 2 seconds of any video        |
| `point`  | Gold label + big line                                             | "Real costs" breakdowns             |
| `number` | One huge number + line                                            | Totals, results                     |
| `list`   | Title + ticks appearing one by one                                | Steps, checklists                   |
| `myth`   | Myth card gets crossed out, reality card appears                  | Myth vs reality pillar              |
| `meme`   | Full picture + one relatable line in TikTok-style text, slow zoom | Runify-style relatable posts        |
| `screen` | One big word over a phone showing a real app screenshot           | App showcase ("Pick, Follow, Earn") |
| `cta`    | Lanzo icon, line, "Free on Lanzo · link in bio"                   | Last scene                          |

Wrap words in `*stars*` to colour them gold. Add `"pose"` (hello, go, win,
pack, new-order, encouraging, oops, thinking, welcome-back, rest, main) to show
Lanzo. Examples are in `videos/`.

Set `"voice": "none"` for videos meant to carry a **trending sound**: render
without voice, then pick the sound inside TikTok when posting (TikTok only lets
you add its licensed sounds in the app). Each scene then lasts `"seconds"`.

## Videos from the script library (hook + meat + CTA)

The script library (50 hooks x 5 meats x 3 CTAs = 750 videos) is copied in
`library/library.json`. The source and the readable list live in the project
files at `marketing/video-scripts/` (`lanzo-video-scripts.html`). Refresh the
copy here when the library changes.

Pick combinations by id and the factory builds them:

```bash
npm run combo -- H07-M5-C2 H12-M3-C3     # full videos, about 45-60 s
npm run combo -- --short H07-M5-C2       # hook + payoff + CTA, 15-20 s
npm run combo -- --only-specs H07-M5-C2  # write the specs to videos/combos/ only
```

- Each meat has its own visuals (`MEAT_SCENES` in `scripts/combo.mjs`): M1 app
  tour, M2 before and after, M3 the three questions, M4 the "you" story, M5
  Step 1-2-3. Voice-over follows the library text word for word.
- C1 is refused until the public quiz page exists (the library marks it
  "NEEDS"). C2 says "spots are limited": only post it while a beta round has a cap.
- M2's "[OPTIONAL REAL QUOTE]" sentence is always dropped. Real tester quotes
  need written permission first.
- Fact-check notes from the library are printed while building. Read them.

## Brand rules for every video

- Lanzo is a shark called Lanzo, never "your shark".
- No AI-generated people presented as real. Meme pictures are Lanzo, our own
  app screenshots, our own photos, free-licence stock (Pexels, Unsplash) or AI
  pictures of places and objects only.
- No celebrity photos, film stills or other people's memes (copyright and
  likeness risk, even though big accounts do it).
- Money examples: US and EU only, honest numbers, no income promises.

## Run it on the Mac (one-time setup, about 10 minutes)

You only need this if you want to make videos without Claude. Otherwise just
ask Claude in a thread ("make 10 videos for this week") and the MP4s appear in
the project files.

1. Install Node.js 22 from https://nodejs.org (the "LTS" button).
2. Open the **Terminal** app and paste, one line at a time:

   ```bash
   git clone https://github.com/harun01ha/online-business-app.git
   cd online-business-app/tools/video-factory
   npm install
   bash scripts/setup-voice.sh
   ```

3. Make all videos in `videos/`: `npm run make`. They land in `out/`.
4. Make one video: `npm run make -- videos/meme-first-sale.json`.
5. Make a photo slideshow (TikTok photo mode, Instagram carousel) instead of a
   video: `npm run make -- --slides videos/myth-need-money.json`. One PNG per
   scene lands in `out/<id>/`.
6. Preview and tweak in a browser: `npm run studio`.

## AI pictures and clips (optional)

The Mac is an M5 with 16 GB of memory.

- **AI pictures (works well locally):** install the free
  [Draw Things](https://apps.apple.com/app/draw-things/id6444050820) app and use
  a fast image model (for example Z Image or FLUX). Save backgrounds into
  `assets/` and use them in `meme` scenes. Places and objects only, no people.
- **AI video clips (not practical locally on 16 GB):** the free open models
  (LTX-2.3, Wan 2.2) need 32 GB or more on a Mac and are slow even then. Use them
  only for an occasional "wow" shot, through free cloud quotas, and keep
  clips of Lanzo or objects, never realistic people.

## Weekly trend routine (15 minutes, Monday)

1. Open TikTok **Creative Center** → Trends (free, no login needed for most
   views): note the top rising sounds and hashtags in the US and UK.
2. Scroll your For You page in the side hustle niche for 10 minutes and save
   3 formats you see repeated (the format, not the video).
3. Send the list to Claude: it writes the week's specs in those formats, for
   our niche, renders them, and you add the trending sound when posting.
