# The shark (mascot) and app sounds

The shark is a guide, not a game character. It shows up at a few real
moments with one short line, then gets out of the way. No points, no outfits,
no streak guilt.

## Look

Cobalt blue (`#3B5BDB`) body, off-white (`#F6F5F1`) belly, yellow (`#F5B82E`)
lightning-bolt dorsal fin, pointed snout, one row of small teeth, focused eyes
with heavy brows. Flat vector style. Made with Google Flow from the prompts in
the project files (`brand/mascot/pose-prompts.md`); originals are kept there too.

The **app icon is not the shark**. It is a separate symbol (the founder's
choice), so the shark lives only inside the app.

## Poses and where they appear

Files: `public/mascot/shark-<pose>.webp` (1024 px, transparent, same scale in
every pose, 65 to 90 KB each). Cut from the founder's 2K Google Flow exports
(kept in project files under `brand/mascot/originals-2k`), so they stay sharp
on 3x phone screens.

| Pose           | Moment (code)                    | Screen                                                                             |
| -------------- | -------------------------------- | ---------------------------------------------------------------------------------- |
| `hello`        | `welcome`                        | Home, first visit (above the quiz card)                                            |
| `go`           | `match`, `action`, `action-open` | Quiz result; lesson action step; finish with the action still open                 |
| `encouraging`  | `wrong`                          | Quick check, wrong answer                                                          |
| `win`          | `lesson-done`, `route-done`      | Lesson finish                                                                      |
| `pack`         | `pack`                           | Lesson finish when a reward pack unlocks                                           |
| `new-order`    | `milestone`                      | Lesson finish when a phase is complete                                             |
| `welcome-back` | `welcome-back`                   | Home after 7 or more days away                                                     |
| `rest`         | `empty`                          | Empty progress screen                                                              |
| `thinking`     | `no-results`                     | Search with no results                                                             |
| `oops`         | `error`                          | Error screen in the student app                                                    |
| (walkthrough)  | first visit                      | 5-screen "How the app works" (hello, thinking, go, pack, win), replay from Profile |
| `main`         | (spare)                          | Marketing, store screenshots                                                       |

All lines, poses and sounds per moment are in `src/lib/mascot/mascot.ts`
(`MOMENTS`). Change the words there; tests check every line is short and never
mentions money, income or getting rich.

## Behaviour

- **Pops in** when it appears, then **floats** gently (like it's in water).
- **Tap it**: it wiggles, plays a soft bubble sound and says its next line.
- The same page always shows the same line (seeded by the lesson or the day).
- **Focus mode** hides it in lessons. **Settings > Show the shark** turns it off
  everywhere (the finish screen then shows the plain tick again).
- **Reduce motion** (app setting or phone setting) stops all its animation.
- Welcome back: Home remembers the last day the app was opened
  (`obapp:seen`, this device only for the beta).

## Sounds

Files: `public/sounds/<cue>.mp3`, made for this app (synthesised, no
third-party samples), 2 to 25 KB each. They are balanced by loudness: taps
quietest, feedback in the middle, celebrations a little louder, all soft enough
to sit under music. To change one, edit
`scripts/sounds/make_sounds.py` and run `python3 scripts/sounds/make_sounds.py`
(needs numpy and ffmpeg).

| Cue         | When                                                      | Feel                                 |
| ----------- | --------------------------------------------------------- | ------------------------------------ |
| `select`    | Tapping an answer in the quiz, walkthrough Next           | Soft pop                             |
| `tick`      | Checklist tick, quiz answer, lesson read with action open | Tiny wooden click with a water drop  |
| `correct`   | Right answer, action confirmed                            | Bubble + two rising notes            |
| `wrong`     | Wrong answer                                              | Soft, low two notes down (no buzzer) |
| `complete`  | Lesson done, quiz result                                  | Fin swoosh + three-note rise         |
| `unlock`    | Reward pack unlocked                                      | Rising swoosh into a bright chord    |
| `milestone` | Phase or route complete                                   | Thump + rising run + shimmer         |
| `shark`     | Tapping the shark                                         | Two soft low bubbles (quietest)      |

- On by default; **Settings > Sounds** turns them off, with a "Hear them" row
  to preview each one.
- On iPhone the audio session is "ambient": it follows the silent switch and
  never stops the learner's music.
- Sounds start inside the tap that caused them, which phones require.

## Vibration and the native apps

`src/components/app/feedback.ts` is the one place for sound and vibration
(`feedback(cue)`).

- Web: Android vibrates with a pattern per cue (`HAPTICS`); iPhone browsers
  can't vibrate.
- iOS and Android apps (Capacitor, after the beta): add `@capacitor/haptics`.
  `feedback.ts` already calls its `impact` and `notification` methods when it
  runs inside the native app, so screens don't change.
- Images and sounds are plain files in `public/`, so they are bundled into the
  native app and work offline.
- Later, if wanted: an animated shark (Rive) for the finish screen, push
  notifications in the shark's voice, and the shark as the AI coach's face.
