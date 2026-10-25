# Design system

Calm, premium, minimalist, mobile-first. One clear next action per screen.

## Colour

Tokens live in `src/app/globals.css` (light and dark).

| Token                        | Use                                                          |
| ---------------------------- | ------------------------------------------------------------ |
| `primary`                    | The one accent: next action buttons, progress, links         |
| `success`                    | Only for completed things (ticked tasks, reached milestones) |
| `muted` / `muted-foreground` | Secondary text and surfaces                                  |
| `card`, `border`             | Content containers                                           |
| `destructive`                | Errors and irreversible actions                              |

No gradients, no decorative animation.

## Type

Geist Sans. Body 16 to 18px on mobile, short line lengths for lessons.

## Layout

- Design at 390px width first, then enhance.
- 16px side padding on mobile, max content width 768px for reading pages.
- Touch targets at least 44px (buttons default to 44px height).

## Accessibility

WCAG 2.2 AA contrast, visible focus rings, one `h1` per page, decorative
icons have `aria-hidden`, all images need alt text.

## Components

shadcn/ui primitives in `src/components/ui`. Product components planned:
NextActionCard, RoadmapPath, PhaseHeader, MilestoneBadge, LessonHeader,
lesson blocks (Step, Image, Callout, Resource, Tool, Checklist, Assignment,
RichText), ScoreBreakdown, PaywallCard, EmptyState.
