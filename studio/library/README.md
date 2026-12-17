# Section library

31 page sections plus the nav and footer, lifted from the locked pages of the first full client build (a renovation contractor, Dec. 2026). Each one keeps the layout the client signed off at 390, 768 and 1440. The brand, copy and photos are taken out.

See every section: `python3 tools/demo.py`, then open `preview/index.html`. Each section is also a real page of its own (`preview/sections/<name>.html`), where its motion and scroll behaviour work.

## Files

| Path | What it is |
|---|---|
| `tokens/base.css` | Type, space, radius, sizes, shadows, motion, and how `data-surface="field"` and `"navy"` switch the colour roles. Shared by every theme. |
| `themes/template.css` | The blank theme to copy for a new client: every colour role and font with what it is for and the contrast it must pass, plus the one `skin:` line. Same names as the Figma template's variables. |
| `themes/neutral.css`, `themes/example-clay.css` | Two filled-in examples, deliberately far apart (round, hairline, soft shadow; square, black line, hard shadow, caps). Placeholders that pass contrast, not designs. |
| `core.css`, `core.js` | Base styles, the main button and its light, links and focus, the nav, review parts, the current-year script. Every page loads them. |
| `sections/<name>/` | `section.html`, `section.css`, `section.js` (when it has behaviour), `section.json` (name, group, what it is, id). |
| `sections.json` | All sections in order, the same fields. |
| `assets/` | Neutral placeholders: `photo.svg` (any ratio, crops to fill), `portrait.svg` (4:5), `face.svg`, `logo.svg`, `cover.svg`. |
| `components/<name>/` | Building blocks every section uses, each with several versions to pick from: `<name>.css`, `<name>.js`, and `index.html`, a picker page that shows every version in any theme. First one: `buttons`, nine independent layers (shape, fill, stroke, depth, type, size, icon, hover, press) with presets and a catalogue measured from real sites (`catalogue.js`, `RESEARCH.md`). Then `skin`: the eight layers every part shares (shape, stroke, depth, fill, type, density, motion, focus), set once on a wrapper with `data-skin`; buttons follow it through `skin.js` (`data-role="primary"` or `"secondary"`), and the plain field, select, slider, checkbox, radio, switch, tabs, chips, badge and card read it from `skin.css`. Load order: tokens, theme, `buttons.css`, `skin.css`, `buttons.js`, `skin.js`. Then `fields`: a form field's own eight layers on top of the skin (style, label, required, error, checking, tick, focus, width), set once on the form with `data-f-*`, with real checking and an error summary in `fields.js`, presets and a catalogue of 38 real forms. |
| `tools/build_component.py` | Builds a component's picker page as one file: `python3 tools/build_component.py buttons` writes `preview/components/buttons.html`. |
| `components/skin/library.css` | Connects the sections to the skin: inside `data-skin`, `--radius-md`, `--radius-sm`, `--radius-control` and the card, photo and float shadows point at the skin, and tabs, filter pills, form fields and the nav pill take its edges, type and fill. |
| `tools/demo.py` | Builds `preview/` (not committed). `--theme path/to/theme.css` previews the library in a client's theme; the skin comes from the theme's `skin:` line, `--skin "shape=pill depth=hard"` overrides layers. |

## A new client in two files

1. Copy `themes/template.css` to the client's folder and fill it: colours, fonts, and the `skin:` line (try layers in `components/skin/index.html`).
2. Put the skin line on `<body>` as attributes: `<body data-skin data-shape="round" data-stroke="hair" data-depth="soft" data-fill="solid" data-type="semibold" data-density="regular" data-motion="smooth" data-focus="ring">`.

Every section then wears the brand and the feel; nothing in a section changes. Mark buttons with `data-role="primary"` or `"secondary"` and the skin styles them.

Load order on a page: `tokens/base.css`, the theme, `core.css`, `components/skin/skin.css`, `components/buttons/buttons.css`, `components/skin/library.css`, then each section's CSS. Scripts: `core.js`, `components/buttons/buttons.js`, `components/skin/skin.js`, then each section's JS.

## The sections

| Group | Section | What it is |
|---|---|---|
| Openers | `hero` | Eyebrow, Display heading with accent, intro, main button and reviews row, wide film that grows to fill the screen on scroll |
| | `hero-plain` | The hero without film or button, for inner and legal pages |
| | `step-card-hero` | Heading, lead, button and reviews row beside a card with three looping step clips |
| | `confirmation-hero` | After a form: check eyebrow, heading with the first name, lead, reviews row |
| Trust and proof | `logo-ticker` | Plain grey logo ticker, no label |
| | `area-ticker` | Small label, two rows of area names moving opposite ways |
| | `client-stories` | Pill tabs per client, draggable photo ticker, cut-out portrait, two quotes |
| | `review-cards` | Three review cards in the review site's shape, reviews row under |
| | `named-review` | One lead review with staff named, two short reviews under a rule |
| | `endorsement` | What an endorser checked, as a list, and their quote |
| Explaining the offer | `stacking-steps` | Three step cards that stack on scroll, a terms card that opens, three reviews |
| | `path-strip` | Every stop from first call to aftercare on one line, paid steps numbered |
| | `step-section` | One step in depth: meter, eyebrow, heading, intro, hairline rows, fee line |
| | `terms-block` | Heading, line, the terms box open, one review |
| | `numbered-steps` | Three numbered rows with a tag each and a call line under |
| | `included-list` | Numbered rows of what is included; the heading stays in view while the list scrolls |
| | `range-table` | Three tiers with a price range, a bar by thirds and a photo each |
| | `concern-answer` | Each worry a client has, then how the business answers it |
| | `story-chapters` | The business story in short pinned chapters with a photo each |
| | `photo-promise` | 16:9 photo beside a heading, a promise with tap-to-call and a review |
| | `list-card` | Heading and line beside a white card with three icon items |
| Showing the work | `before-after` | Pill tabs over a 16:9 before and after drag slider |
| | `project-gallery` | One project: 16:9 media, caption, thumbnails |
| | `project-links` | Project or service links: 16:9 photo on the background, title, arrow, one line |
| | `project-grid` | Filter by type and area, count line, cards, show more |
| People | `team` | 4:5 portraits with a client's line each and a "how you stay informed" panel |
| | `person-words` | A 4:5 portrait beside name and role, their words, one review card |
| Closing | `faq` | Pill tabs by topic, rows that open, call line under |
| | `booking` | Feature colour with window light: three steps and a review beside the form |
| | `free-guide` | Guide cover, tag, title, four points, secondary button |
| Long text | `long-text` | Legal or long text: contents list, sticky from 1024, parts at 52ch |
| Shell | `nav`, `footer` | The bar that turns into the pill at the page's third section; the phone-first footer |

## Checked

Dec. 1, 2026: every section page renders at 390, 768 and 1440 with no sideways scroll and no script errors. Section heights match the locked originals within 10 percent at 390 and 1440, except where the placeholder copy runs a line longer or shorter (`step-section` at 390, `review-cards` and `concern-answer` at 1440). Rendered in the first client's theme, the sections match that client's locked pages, so a theme file alone carries the brand.

## Known gaps

- Slot lists (each section's slot names and length limits, for the copywriter) are not generated yet.
- The Figma twin (a master file with one component set per section, bound to variables) is not built yet.
- The blog list and blog post sections join when that build locks.
- Placeholder headings with the accent phrase in the middle repeat words ("Heading that promises accent heading that promises."). The real copy replaces them.
