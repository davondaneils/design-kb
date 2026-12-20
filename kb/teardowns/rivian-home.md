# Rivian: home page

- **URL:** https://rivian.com/en-CA
- **Measured:** 2026-12-19, Playwright Chromium, light scheme, 1440 and 390 wide, `kb/teardowns/measure.mjs` (raw: `data/rivian-home.json`). Nav states read with a scroll probe. No screenshots in this public repo.
- **Why it is here:** a Yes in the taste swipe (Davon's picks of real sites, Dec. 2026), the premium product set. Everything below is measured unless marked **opinion**.
- **Strongest in:** colour pacing between sections, type scale, motion restraint.

## Measured values

| Area | Value |
|---|---|
| Families | One custom sans (Adventure), weights 400 and 600 only |
| Type steps (1440) | 14, 16, 20, 32, 56, 72; model names 360 |
| Type steps (390) | 14, 16, 20, 24, 44, 72 |
| Line height | 16/24 (1.5), 32/32 (1.0), 72px at 0.96 |
| Tracking | -1% at 16, -2% at 32, -2.5% at 72 |
| Text colours | `#000` and `#fff` (21:1), one grey `oklch(0.783 0 0)` |
| Accent | Amber `oklch(0.805 0.17 74)`, primary buttons only |
| Backgrounds | Vertical gradients from one section's colour to the next: `oklch(0.961 0 0)` to `oklch(0.717 0.044 239.7)` (the next photo's sky); `oklch(0.273 0.006 157)` to black over 400px |
| Spacing | 4px base; inside 8 to 16, between components 24 to 48, sections 128 (phone 80); max width 1440 |
| Shape | Pill buttons 55px tall (phone 40), cards 20px, header 12px; two shadows on the page |
| Motion | 150ms colour, 75ms press, all on `cubic-bezier(0.83, 0, 0.17, 1)`; 6 videos; 15 reduced-motion rules |
| Measure | 57 characters per line (512px column), phone 43 |

## What it does right
- **Backgrounds hand off through the photos.** Each gradient ends on the colour of the next photo, so sections join without an edge. Not yet in the skills before this teardown; now design-layout 06 move 9.
- **One family, two weights, one huge moment** (360px model name). design-typography 02: reduce, larger size contrast.
- **Tracking and leading tighten with size**, under 1.0 from 72px (design-typography 01).
- **One easing curve for all UI** at 75 to 150ms; the drama is in video and one pinned story.

## Borrow
Gradient hand-offs sampled from photos; text in black and white with one accent on the main action; the 8/16/24/48/128 tiers.

## Do not borrow
White 20px text on a bright sky ("Award-winning safety"), likely under 4.5:1 at the worst pixel (design-art-direction 03). The 5,850px pinned model stretch outside a multi-model product.
