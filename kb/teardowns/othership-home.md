# Othership: home page

- **URL:** https://www.othership.us/
- **Measured:** 2026-12-19, Playwright Chromium, light scheme, 1440 and 390 wide, `kb/teardowns/measure.mjs` (raw: `data/othership-home.json`). Nav states read with a scroll probe. No screenshots in this public repo.
- **Why it is here:** a Yes in the taste swipe (Davon's picks of real sites, Dec. 2026), the premium product set. Everything below is measured unless marked **opinion**.
- **Why this one:** the playful pick that still holds together ("strikes the balance very well").
- **Strongest in:** a loud palette kept calm, photo grading, phone conversion bar.

## Measured values

| Area | Value |
|---|---|
| Families | Lido Condensed (condensed serif) for headlines; Founders Grotesk 300 to 700 for the rest |
| Type steps (1440) | 12, 13, 14, 16, 20, 21, 24, 28, then 56 (h2) and 72 (h1) |
| Type steps (390) | 12, 13, 14, 16, 18, then 39 (h1, h2) |
| Line height | Headlines 1.0 (72/72, 56/56); body 13/19.5 (1.5) |
| Tracking | Body +0.7px; labels 12px uppercase +2px |
| Text colours | Aubergine `#372338` (about 8,300 text items) and white (2,500); lime `#dbf572` only for one closing phrase in a headline |
| Palette | Lime `#dbf572`, mint `#a7cfc9`, orchid `#cb72c4`, rust `#a24e2b`, aubergine `#372338`, paper `#ece8e3`; used on buttons, tags, nav pills and section fields |
| Photo treatment | One warm sauna grade across shoots; overlay `linear-gradient(rgb(55 35 56 / .2), rgb(55 35 56) 95%)` |
| Shape | Pills 30px (nav), tags 16px, buttons 5 to 8px; seven radii in all; no shadows |
| Phone | Fixed bottom bar: "Book a class" (lime) and "Buy a pass" (rust) |
| Motion | 300ms ease; text marquee 40s infinite; icon spin 6s infinite; 0 reduced-motion rules |

## What it does right
- **Loud palette, one ink.** Five bright colours, but words stay in one dark brand ink or white; colour lives on things you tap or scan. Added to design-color palette building.
- **One grade for every photo**, and photos fade into the brand's dark colour (design-art-direction: one treatment per set; design-layout 06 move 9).
- **Condensed serif at 1.0** lets a long, warm headline sit on two lines at 72px.
- **The two main actions are always under the thumb** on phone, in the same words as the hero and nav (design-conversion 01).

## Do not borrow
Body at 13px, weight 300 (floor 16px, no light under 24px). Endless loops with no reduced-motion rules and no pause (WCAG 2.2.2). Three promos at once (bar, side tab, popup on the third screen). Seven corner radii.
