# Eight Sleep: home page

- **URL:** https://www.eightsleep.com/ (holiday version)
- **Measured:** 2026-12-19, Playwright Chromium, light scheme, 1440 and 390 wide, `kb/teardowns/measure.mjs` (raw: `data/eightsleep-home.json`). Nav states read with a scroll probe. No screenshots in this public repo.
- **Why it is here:** a Yes in the taste swipe (Davon's picks of real sites, Dec. 2026), the premium product set. Everything below is measured unless marked **opinion**.
- **Caveats:** the page scrolls an inner container, so `pageHeight` reads 900; values come from visible elements while scrolling.
- **Strongest in:** feature presentation, serif and sans pairing, light and dark pacing.

## Measured values

| Area | Value |
|---|---|
| Families | Display serif (Bethany Elingston) for the h1 and quotes only; Neue Montreal for everything else; IBM Plex Mono for eyebrows; Oswald for a few numbers |
| Type steps (1440) | 12, 13, 14, 15, 16, 18, 22, then 36 (feature list), 44 (h2), 96 (h1) |
| Type steps (390) | 12, 14, 15, 16, 22, then 32 (h2), 44 (h1) |
| Line height | h1 96/100.8 (1.05), h2 44/48.4 (1.1), body 16/22.4 (1.4) |
| Text colours | `#000`, `#151514` (18.3:1), `#fff`; blue `#1862ff` for small marks |
| Backgrounds | White and `#f7f7f7` for product sections; navy and black for proof (app, scientists, reviews); photos under text fade `transparent 48.7%` to `#000 84.2%` |
| Shape | Main buttons black, 8px radius; choices are pills; cards 16 to 24px; floating cards `0 55px 110px -20px rgb(0 0 0 / .4)` |
| Nav | Clear with white text over the hero, then a white bar; links 12px uppercase, tracked |
| Spacing | Sections 90px top and bottom (phone 60); max width 1440 |
| Motion | Buttons 200ms ease-out; images 500ms `cubic-bezier(0, 0, 0.2, 1)`; 12 videos; 8 reduced-motion rules |

## What it does right
- **One serif voice.** The serif appears only in the hero line and in quotes, so it always means "the big moment" or "a person speaking" (design-typography 02: contrast on one axis).
- **Features as a big text list** (36px, active black, others light grey, a ring timing each clip). All options are read at a glance. Opinion.
- **Proof on the photo:** small app readouts (61°, 78°, a score of 96) placed on lifestyle photos. Opinion.
- **Light for product, dark for proof**, with photos fading into the dark (design-layout 06 move 9).
- **One shape for actions, another for choices** (8px rectangles vs pills).

## Do not borrow
Captions at 9 to 11px (floor 12px, labels only). Sale bar, sticky nav and chat bubble over content at once on phone. Auto-advancing features and carousels need a visible pause (WCAG 2.2.2).
