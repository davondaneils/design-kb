# Leica: home page

- **URL:** https://leica-camera.com/en-US
- **Measured:** 2026-12-19, Playwright Chromium, light scheme, 1440 and 390 wide, `kb/teardowns/measure.mjs` (raw: `data/leica-home.json`). Nav states read with a scroll probe. No screenshots in this public repo.
- **Why it is here:** a Yes in the taste swipe (Davon's picks of real sites, Dec. 2026), the premium product set. Everything below is measured unless marked **opinion**.
- **Strongest in:** section layout (a fixed opener with a varied body), quiet neutrals, navigation on scroll.

## Measured values

| Area | Value |
|---|---|
| Families | Outfit (free, Google Fonts), weights 300, 400, 600 |
| Type steps (1440) | 12, 14, 16, 18, 20, 24, then 54 (h2) and 76 (h1); nothing between 24 and 54 |
| Type steps (390) | 12, 14, 16, 18, 20, then 40 (h2) and 44 (h1) |
| Line height | Body 18/28 (1.56), h2 54/59.4 (1.1), h1 76/85 (1.12) |
| Tracking | normal at every size |
| Text colours | `#222` (14.6:1 on `#f5f5f5`), secondary `#6c6c6c` (4.82:1 on `#f5f5f5`) |
| Accent | Leica red only in the logo and a small dot on hero buttons |
| Backgrounds | Flat paper tones per section: `#fff`, `#f5f5f5`, `#f2efeb`, `#d7d2cb`, `#d1d4d3` |
| Nav | 77px clear over the hero, then 64px, white at 50% with `blur(8px)`, 300ms ease-in-out; phone 72px |
| Shape | Pill buttons 48px tall, 24px radius; cards and photos 2 to 4px; no shadows |
| Motion | 150ms colour on `cubic-bezier(0.4, 0, 0.2, 1)`; image hover 500ms; no video; 1 reduced-motion rule |
| Measure | Intro column 880px at 18px: 86 characters per line; phone 38, centred |

## What it does right
- **Same opener, different body.** Ten sections open with a centred 54px heading and a centred intro, then a different block each time (photo mosaic, four-up grid, hairline carousel, form card, slider, overlapping card). Now design-layout 06 move 10.
- **A size gap.** Reading sizes stop at 24, display starts at 54 (design-typography 01 rule added from this set).
- **Nav hands over on scroll:** clear, then shorter and frosted (design-ux 02 expert move added).
- **A free font looks premium** because of size contrast and space, not the face.

## Do not borrow
Centred intros of 4 lines (9 on phone): centred text only for 1 to 3 lines (design-typography 05). 86-character measure, over 75. Body at weight 300 at 18px breaks the light-weight floor (design-typography 02); it survives only because the text is `#222`.
