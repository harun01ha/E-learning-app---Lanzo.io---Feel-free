# Reels ("AI-animated" short videos)

Vertical 1080x1920 reels in one house style: off-white paper, one red accent,
word-by-word captions top left (key words in a red serif italic), a mono HUD
line with a live stat, an animated prop in the middle that changes every few
seconds, and a cartoon presenter at the bottom whose mouth moves with the voice.

## Make one

```sh
node scripts/reel.mjs reels/r01-stop-watching.json [more specs...]
node scripts/reel.mjs --sheet-only reels/r01-stop-watching.json   # contact sheet again
```

Output in `out/reels/`: `<id>.mp4` (audio at -14 LUFS), `<id>.sheet.jpg`
(2 frames per second, for review) and `<id>.timed.json` (what was rendered).
Set `BROWSER_PATH` to a Chrome headless shell if Remotion cannot find one.

## Spec

```jsonc
{
  "id": "r01-stop-watching",
  "draftVoice": "am_michael",   // Kokoro draft voice, or
  "voiceFile": "voice/r01.mp3",  // a finished voice in assets/ (timed by align.py)
  "speed": 1.0,
  "presenter": "hoodie",         // assets/presenters/<name>/; leave out for Lanzo
  "scenes": [
    {
      "say": "I did *$36,000* in sales.",   // *stars* = key words
      "hud": "proof",
      "stat": { "label": "total sales", "text": "$36,336" },
      "prop": { "kind": "proof", ... },
      "pose": "explain",
      "poses": [{ "at": "sales", "pose": "point" }],   // change pose on a word
      "stamp": { "text": "0 sales", "at": "sales", "x": 700, "y": 1080 },
      "transition": "dots" | "whip"
    }
  ]
}
```

Cues (`at`, `youAt`, `rightAt`, `burstAt`, `zoomAt`, `numberAt`) are spoken
words; `word#2` means the second time that word is said in the scene.

Props: `counter`, `crowd`, `versus`, `explode`, `phone`, `checklist`, `card`,
`chart`, `steps`, `prompt`, `cta`, `proof` (types in `src/reel/types.ts`).

`proof` shows a real dashboard screenshot: it zooms onto `box` ([x, y, w, h]
in screenshot pixels), rings it in red and redraws `value` big, with the line
"my results · yours will vary". Hide private names in the screenshot first.
Screenshots live in `assets/results/` (not in git; copy them from
`/mnt/project-files/marketing/reels/results/`).

## Presenter and lip sync

`assets/presenters/hoodie/` holds, per pose, `<pose>.png` (closed mouth, no
background) and two feathered mouth patches `<pose>-mid.png`, `<pose>-open.png`
with their boxes in `mouths.json`. Poses: celebrate, arms-crossed, three,
present, point, shrug, thumbs-up, shocked, thinking, point-up, explain, wave.

To add poses: make three 1024 px images that differ only in the mouth (closed,
half open, open; one edit each from the same original, more edits fade the
colours), list them in `sources.json` and run

```sh
python3 scripts/presenter_assets.py <folder with the jpgs> assets/presenters/hoodie/sources.json assets/presenters/hoodie
```

While rendering, `reel.mjs` reads the voice loudness for every video frame and
picks closed / half / open; the mouth stays shut between words.
