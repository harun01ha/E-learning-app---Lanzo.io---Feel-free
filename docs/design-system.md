# Design system

Premium, warm and motivating, mobile-first. One clear next action per screen.
Learners should feel their progress and want to come back, without dark
patterns (see "Motivation rules" below).

## Colour

Tokens live in `src/app/(frontend)/globals.css` (light and dark, following the
device setting). Each colour has a soft fill and an `-ink` text shade that
passes WCAG AA on that fill.

| Token                          | Use                                                      |
| ------------------------------ | -------------------------------------------------------- |
| `primary`, `primary-soft/-ink` | The brand (indigo): next action buttons, progress, links |
| `reward`, `reward-soft/-ink`   | Gold, only for XP, streaks, badges and celebrations      |
| `success`, `success-soft/-ink` | Completed things and Tip boxes                           |
| `heads-up-soft/-ink`           | Heads-up (warning) boxes: calm blue                      |
| `mistake-soft/-ink`            | Common mistake boxes: warm orange, not alarming red      |
| `muted` / `muted-foreground`   | Secondary text and surfaces                              |
| `card`, `border`               | Content containers                                       |
| `destructive`                  | Errors and irreversible actions only                     |

No gradients, no neon. The one exception is the app icon (below).

## Name and icon

- Name: **Lanzo**. Tagline: "Stop consuming content. Start building."
- App icon: white 3D letter L that climbs one step and ends in a gold shark
  fin, on an indigo gradient (#5677F2 to #2238A8). Files in `public/brand`
  (`lanzo-icon.svg` is the master; PNGs at 192 and 512, plus a maskable
  version with a safe zone for Android). The favicon and the Apple touch icon
  are made from the same master (the browser-tab icon uses
  `lanzo-icon-rounded.svg`, since browsers do not round corners; phones round
  the square versions themselves). The 1024 px App Store version is in the
  project files under `brand/icon`.
- The icon may use the gradient and gold because it stands alone on a home
  screen; inside the app the colour rules above still apply.

## Type

- Display: Bricolage Grotesque 600/700 (`font-display`), headings only.
- Body: Geist Sans (`font-sans`).
- Scale (px): 12 label · 14 meta · 15 card text · 16 body · 18 lead · 20
  step title · 24 · 30 page title. Lessons use 16 with relaxed line height.

## Spacing, shape and layout

- 8-pt grid (Tailwind 2 = 8 px). Cards pad 16 to 20 px; sections 32 px apart.
- Corners: 12 px inputs, 16 px boxes, 24 px cards, full round for buttons.
- Design at 390 px first; content max width 576 px on phone screens.
- Touch targets at least 44 px; primary buttons 52 to 56 px.

## Motion

150 to 300 ms, ease-out. Pulse on the current phase only. Check pop on ticks,
confetti (1.6 s) on lesson complete and phase badges. Everything is switched
off when the device asks for reduced motion. Vibration works on Android only;
sound is off until the learner turns it on.

## Components (`src/components/learn`)

| Component                     | What it is                                          |
| ----------------------------- | --------------------------------------------------- |
| `ProgressBar`, `ProgressRing` | Route, phase, lesson and XP progress                |
| `StreakBadge`, `FreezeBadge`  | Flame streak counter and streak freezes             |
| `XpChip`, `PhaseBadge`        | Level and XP; phase badges (earned or to come)      |
| `StreakNudge`                 | Gentle daily nudge with an opt-in reminder switch   |
| `OpenRouteCard`               | Route card: outcome, difficulty, time, start cost   |
| `ComingSoonCard`              | Teaser for an unwritten route: Notify me and Vote   |
| `Callout`                     | Tip, Heads-up and Common mistake boxes              |
| `Checklist`                   | Big tap targets, check pop, live "x/y done"         |
| `NoteBox`                     | Task note with autosave status and character count  |
| `LessonPlayer`                | A lesson in short steps, with the completion screen |
| `BadgeUnlock`                 | End-of-phase badge moment                           |
| `PlanSoFar`                   | The learner's own notes shown back on the roadmap   |
| `Confetti`                    | Decorative burst, respects reduced motion           |

## Motivation rules (no dark patterns)

- Progress and streaks reward real learning steps only.
- No fake scarcity, timers, reviews, learner counts or income claims.
  Placeholders are written `[LIKE THIS]` and must be replaced with real data.
- No guilt copy. Reminders are opt-in and one tap turns them off.
- Promise what the course delivers (a first test campaign), never a sale.

## Accessibility

WCAG 2.2 AA contrast, visible focus rings, one `h1` per page, decorative
icons have `aria-hidden`, all images need alt text, screen-reader labels on
progress, streaks and icon buttons.
