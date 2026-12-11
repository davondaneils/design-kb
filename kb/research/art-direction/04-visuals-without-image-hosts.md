# Research 04: Visuals without image hosts

Researcher, 2026-10-09. Brief: `kb/briefs/art-direction/04-visuals-without-image-hosts.md`.

## Key findings
1. **Inline SVG as one image for assistive tech.** MDN: "it is a good idea to set `role="img"` on the outer `<svg>` element and give it a label"; "use `aria-labelledby` if a visible label is present, otherwise use `aria-label`". For purely presentational images, "consider using the `presentation` role". [V1][V2][V3]
2. **Decorative = null alt.** W3C: decorative images "don't add information to the content of a page", including images used "only to add ambiance or visual interest"; give them `alt=""` so assistive tech ignores them. For inline SVG the equivalent is `aria-hidden="true"`. [V4][V5]
3. **Procedural texture is built into SVG.** `<feTurbulence>` "creates an image using the Perlin turbulence function. It allows the synthesis of artificial textures like clouds or marble." `baseFrequency` takes one value for both axes or two for x and y. [V6][V7]
4. **Grainy gradients** (Chion, CSS-Tricks): "use an SVG filter to create the noise, then apply that noise as a background", layered under a gradient with boosted contrast and brightness; Blink and WebKit "implement `mix-blend-mode` slightly differently". [V8][V9]
5. **Repeating patterns**: SVG `<pattern>` "defines a graphics object which can be redrawn at repeated x- and y-coordinate intervals ("tiled") to cover an area." [V10]
6. **Generative line work**: Tyler Hobbs (shipped generative work in museum collections, Fidenza at Toledo Museum of Art): a flow field is a grid where "At each point in the grid, you store an angle"; resolution "around 0.5% of the image width"; stop curves that come too close to "avoid collisions". [V11][V12]
7. **Data-driven graphics**: Tufte's sparklines are "data-intense, design-simple, word-sized graphics." A graphic made of real data is information, which NN/g shows users look at, unlike decoration. [V13][C10 in 01]
8. **Exemplars draw product in code.** Stripe's homepage contains a billing mockup with real-looking values ("Tokens $0.01 per 1,000 units", "Usage meter"); Linear's imagery is product UI. [V14][C5 in 01]
9. **Vector for scalable art**: Apple HIG recommends "PDF or SVG files" for flat artwork that needs high-resolution scaling, and in visionOS "Prefer vector-based art for 2D images." [V15]

## Numbers
- SVG text must render at 12px or more (lint rule in `tools/lint.mjs`).
- Flow field grid resolution about 0.5% of image width (Hobbs, practitioner).
- Grain: feTurbulence `baseFrequency` 0.6 to 0.9 with `numOctaves` 3 to 4 gives fine film-like grain at 1x (measured on our renders, opinion on taste).

## Conflicting views
- CSS-only illustration (drawing objects with divs and gradients) is popular as a craft demo, but is brittle and hard to keep accessible. SVG is the better default for anything with curves. (opinion)
- Generative art can read as "tech demo" when it is not tied to meaning. Tie it to data. (opinion)

## Claim table
| ID | Claim | Quote | URL | Date | Tier | Status |
|---|---|---|---|---|---|---|
| V1 | role="img" on SVG | "it is a good idea to set `role="img"` on the outer `<svg>` element and give it a label." | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/img_role | 2026-10-09 | 1 | consensus |
| V2 | Naming with aria-labelledby or aria-label | "use `aria-labelledby` if a visible label is present, otherwise use `aria-label`." | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/img_role | 2026-10-09 | 1 | consensus |
| V3 | Presentation role for decoration | "If an image is purely presentational, consider using the `presentation` role." | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/img_role | 2026-10-09 | 1 | consensus |
| V4 | Decorative definition | "Decorative images don't add information to the content of a page." | https://www.w3.org/WAI/tutorials/images/decorative/ | 2026-10-09 | 1 | consensus |
| V5 | Ambiance images decorative | "This image is used only to add ambiance or visual interest to the page." | https://www.w3.org/WAI/tutorials/images/decorative/ | 2026-10-09 | 1 | consensus |
| V6 | feTurbulence | "creates an image using the Perlin turbulence function. It allows the synthesis of artificial textures like clouds or marble." | https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feTurbulence | 2026-10-09 | 1 | consensus |
| V7 | baseFrequency two values | "If two numbers are provided, the first one represents the base frequency in the horizontal direction" | https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/baseFrequency | 2026-10-09 | 1 | consensus |
| V8 | Grain from SVG noise | "The trick is to use an SVG filter to create the noise, then apply that noise as a background." | https://css-tricks.com/grainy-gradients/ | 2026-10-09 | 4 | opinion with shipped demos |
| V9 | Blend modes differ by engine | "implement `mix-blend-mode` slightly differently, so please be sure to test across browsers." | https://css-tricks.com/grainy-gradients/ | 2026-10-09 | 4 | opinion |
| V10 | SVG pattern tiles | "defines a graphics object which can be redrawn at repeated x- and y-coordinate intervals ("tiled") to cover an area." | https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/pattern | 2026-10-09 | 1 | consensus |
| V11 | Flow field definition | "At each point in the grid, you store an angle." | https://www.tylerxhobbs.com/words/flow-fields | 2026-10-09 | 4 | opinion, shipped work |
| V12 | Flow field resolution | "I usually use around 0.5% of the image width for my resolution." | https://www.tylerxhobbs.com/words/flow-fields | 2026-10-09 | 4 | opinion |
| V13 | Sparklines | "data-intense, design-simple, word-sized graphics." | https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/ | 2026-10-09 | 3 | consensus |
| V14 | Stripe builds product mockups with real values | "Tokens $0.01 per 1,000 units" (WebFetch description of homepage markup) | https://stripe.com | 2026-10-09 | 2 | observed |
| V15 | Vector for scalable flat art | "Flat icons, interface icons, and other flat artwork that requires high-resolution scaling: PDF or SVG files" | https://developer.apple.com/tutorials/data/design/human-interface-guidelines/images.json | 2026-10-09 | 1 | consensus |
| V16 | Product bundle reference | Owner's reference, eight screenshots of product stacks from a course seller's holiday sale page: real devices seen almost straight on, big screen at the back, print and a ticket in front, each object a cover with a big title. "its just like a bundle of these mockups" | go.tonyrobbins.com/holiday (screenshots supplied by the owner) | 2026-12-11 | 2 | observed |
| V17 | Generic 3D objects are rejected | Owner on the first 3D round (rounded slabs with thick bezels, real-time WebGL with averaged frames): "No, these aren't good enough yet, they need to be hyper realistic individually." | Flagship sales page product stack, step 2 | 2026-12-11 | 3 | owner correction |
| V18 | Path tracing works in a cloud container | `pip install bpy` gave Blender 5.3.1 with Cycles on Python 3.13; a 1,000 px test with 40 samples and denoising took about 25 seconds on 4 CPU cores | Flagship-os `creative/sandbox/sales/page/stack/bl/` | 2026-12-11 | 3 | measured |

### Product bundle build notes (2026-12-11)
Measured on the Flagship product stack, so the next build starts from numbers.
- White card calibration, for a set `w` metres wide with soft boxes 1.4 w across, 3 w away and about 50 degrees up: room light 0.16 and a 30 w² watt top lamp gave 0.258 linear on a pure white card facing the camera; the key lamp (with a fill at 0.42 of its power) added 0.0144 per w² watt. A key of 46 w² watts gives 0.92.
- With a bright room visible to mirror rays in every direction, a brand blue cover (35, 67, 164) rendered near (70, 95, 180) and graphite (30, 30, 28) near (60, 60, 60). A dark zone toward the camera plus lamps at 50 degrees brought both back to the flat art's colours.
- A light-linked emitter with an empty receiver list lit every object: the white card measured 0.61 instead of 0.258.
- A phone standing on a white floor reflected the floor in the bottom third of its screen until the floor was hidden from mirror rays.
- Final rig, key 46 w² watts: a pure white card measured 243 of 255. With the lamps visible to mirror rays a metal stand facing the key measured 255 flat; with key, fill and top hidden from glossy rays and aluminium at 60% metallic it measured 187 to 191, and a laptop deck under a dark screen rose from 115 (pure metal) to about 200.
- The shadow-only floor left 0 to 9 of 255 alpha across the whole frame; crops showed as grey boxes on white until that floor was subtracted and the alpha feathered at the crop edge.
- Render times on 4 CPU cores: 1600 x 1200 at 96 samples took 110 to 200 s per object; 2600 x 2080 at 128 samples took 490 to 540 s for the 14-object pile.

## Scripts
`skills/design-art-direction/assets/contours.mjs`: seeded contour-map generator (value noise plus marching squares) that prints inline SVG paths. Deterministic per seed. Run and checked by the specialist.
