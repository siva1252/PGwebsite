# Design System — Shree Lakshmi PG

<!-- impeccable:design-schema 1 -->

## World

Boutique-modern hospitality for a warm PG brand in Kharadi. Parchment beige fields, editorial serif display, restrained bronze accent, rectangular controls, photography-led composition.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `--cs-bg-primary` | `#F2EDE4` | Page / hero ground |
| `--cs-bg-secondary` | `#E7DED0` | Soft secondary surfaces |
| `--cs-white` | `#FFFFFF` | Contrast panels |
| `--cs-text-primary` | `#292820` | Headings, primary UI |
| `--cs-text-secondary` | `#82796D` | Body, labels |
| `--cs-accent` | `#A58B6B` | Italic emphasis, underlines, hover |
| `--cs-border-subtle` | `#E5DED3` | Hairlines |
| `--cs-border-strong` | `#CFC4B5` | Button outlines |

## Typography

- **Display:** Instrument Serif (400, italic) — hero headings
- **UI / body:** DM Sans (variable 400–700) — nav, buttons, copy, labels
- Display size via `clamp()` (`--cs-text-display`)

## Components (shipped)

- Fixed header with brand lockup, center nav, rectangular Enquire CTA, mobile panel
- Asymmetric hero (≈45/55): content + portrait media frame
- Shared `.cs-btn`, `.cs-eyebrow`, `.cs-display`, `.cs-body`, `.cs-label`

## Motion

- Header fade/slide in
- Hero staged reveal (eyebrow → lines → body → CTAs → location)
- Media clip-path reveal; hover scale ≈1.035 / 900ms
- Gated behind `html.js`; respects `prefers-reduced-motion`

## Assets

- Temporary hero image: `public/hob-1.webp` via `heroMedia` in `src/content/site.ts`
