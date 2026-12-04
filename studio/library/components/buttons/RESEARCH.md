# Buttons: layers, what real sites do, and the rules

Rebuilt Dec. 4, 2026 from first principles: a button is nine independent layers, each with its own attribute (`data-shape`, `-fill`, `-stroke`, `-depth`, `-type`, `-size`, `-hover`, `-press`, plus the icon markup). Any option in one layer works with any option in the others, because each layer writes its own custom property and the base rule stacks them (background image: state, wipe, fill; box shadow: inner stroke, outer stroke, depth, hover extra; transform: lift plus press). The first version bundled choices ("Lit" meant gradient, highlight, ring and shadow at once) and carried one client's hover effects; both are gone.

## 0. The catalogue (first-hand, Dec. 4, 2026)

Method: Chromium (Playwright) at 1440 by 900, each home page loaded, the largest visible filled or outlined link or button with a short label scored as the main call to action, its computed style read at rest and again 500 ms after hover. Cookie banners, toggles and nav items were dropped by hand after looking at every crop. 64 buttons from 47 sites, plus 7 patterns from the hover.dev button gallery. The data is in `catalogue.js`; the crops are only in the published preview (this repository is public).

Sites: designers Davon named and their peers (DesignJoy, Refactoring UI, The Browser Company, Family, Rauno, Emil Kowalski), product sites with well-known craft (Linear, Stripe, Vercel, Apple, Raycast, Resend, Notion, Figma, Attio, Cursor, Granola), studios and portfolios from One Page Love and footer.design, contractor sites from the Hook Agency and WebCitz roundups, and brands outside software (Aesop, Glossier, Nothing, Polestar, Rivian, Nike, Patagonia). 18 of the 80 sites gave no usable button at the top (blocked automation, only text links, or a cookie wall): Rauno, Emil Kowalski, Paco, Benji, Aesop, Teenage Engineering, Etched, Juggle, Hello Hello, Once Again, Lorenz PHAC, AP Remodeling, Perplexity, Solana, OpenAI, Tesla, Patagonia, Sonos. They are not counted.

| Layer | What the 64 site buttons do |
|---|---|
| Shape | pill 30, soft 12, sharp 8, round 7, square 7 |
| Fill | light neutral 20, brand colour 17, dark neutral 12, ghost 5, gradient 5, tint 2, radial 2, glass 1 |
| Stroke | none 38, 1 px line 11, inner highlight 6, 1 px line + inner highlight 4, 2 px line 3, double (ring with gap) 2 |
| Depth | flat 52, shadow 11, ledge 1 |
| Type | regular 400 25, medium 24, semibold 5, caps 5, mono caps 3, bold 1, mono 1 |
| Icon | none 41, right 14, left 9 |
| Hover | no change on the button itself 33, colour 13, colour + label colour 4, colour + shadow 3, shadow 3, colour + moves 3, moves 2 |

What the numbers say (reading, not proof):
- The common button is a flat pill or 8 px box, regular or medium weight, no icon, and on hover it only changes colour or nothing measurable. Most of the craft is in proportion and colour, not effects.
- The memorable ones each push one layer hard and leave the rest quiet: DesignJoy's key (a #444 to black gradient, white inset highlights at top and left, a 1 px contact shadow), Tactile UI (radial light from the top, a 1 px inner highlight, a 3 px solid ledge, two soft shadows), Ramp (a flat lime button inside a second ring with page colour between), Canopy (arrow in its own circle), Glossar (price or arrow in its own segment), Terrafirma (IBM Plex Mono caps, square, a cut-corner variant), Resend (5 to 10% white gradient on black with a 5% white rim), Decimals (55% paper colour with a white top highlight). Each became a preset.
- Weight is lower than design systems suggest: 25 of 64 labels are 400 and 24 are 500; only 6 are 600 or more. The lab default stays 600 for small screens, but medium and regular are one click away. (Opinion: 600 survives low-quality displays and photo backgrounds better.)
- Hover "no change on the button itself" often means the change happens on a child (an arrow moves) or after a longer transition; the method only reads the button's own style.
- Contractor sites (The Roof Tiger, Capstone Roofing, Oasis Builders) use caps, sharp corners and bright brand fills; the Roof Tiger draws a 2 px line on a photo, which keeps the edge on any picture.

Gallery patterns kept as options: hard offset shadow (Neu Follow), glow (Gradient Shadow), inner highlight on a gradient (Shiny), leading chip that expands (Dot Expand), mono label (AI Button). Left out as gimmicks for a contractor site: dripping paint, magnet pull, marquee label, splash particles.

## 0.1 Rules this rebuild adds

| Rule | Why |
|---|---|
| Gradient light is contrast-locked: a theme sets `--b-hi-k` and `--b-lo-k` to the most the face may lighten or darken before the label drops under 4.6:1; tone, radial and grain run light at the top and shade at the bottom, so a dark button with white text gets its shape from shade. | WCAG 1.4.3 applies to the lightest pixel under the label. The first lab failed this on dark themes (3.3:1 on conic). |
| Texture fills (lines, dots, grain) stay under 10% of the label colour, grain blends with soft-light, so the brightest pixel still keeps 4.5:1. | Measured with tools/check.mjs overlay lint. |
| A floating outline's radius is the face radius plus the gap; a chip's radius is the face radius minus its inset. | Nested radius rule (design-polish). |
| The icon side gets less padding than the text side (16 vs 24 px at 48 px tall). | Optical balance: an icon's box is mostly empty. |
| Every hover lays a 9% state layer of the label colour and every press a 15% one, on top of whatever the chosen hover or press does, so hover and press always differ. | kb/FOUNDATIONS.md state tokens (Material 3 values, 8% and 10 to 12%), rounded up to show on textured fills. |
| Squircle and cut corners use CSS `corner-shape` (Chrome 139+); elsewhere they fall back to 16 px round and 4 px sharp. Never `clip-path`, which would cut off the focus ring. | WCAG 2.4.7. |


## 0.2 Practitioners' own client work (Dec. 4, 2026)

Davon asked for the buttons in the portfolios of top practitioners, not only famous product sites.

- **Brett Williams, DesignJoy.** His "See recent work" link opens a public Figma prototype ([Latest Projects](https://www.figma.com/proto/wbWTRa1jCey4uhInRAmH1r/Latest-Projects?page-id=0%3A1&type=design&node-id=906-2343&viewport=450%2C721%2C0.13&scaling=min-zoom&mode=design)) with 16 slides: Laracon, Laravel Vapor, Rye, beehiiv, Hookdeck, Rodeo, New Campus, Myte, Reality Tools, Dodo Digital, Owl, Yard, Besiide, a self-love habits app and a screencast site. Read from the slides (his designs, not the live sites): a soft grey block offset behind an ink pill (Rodeo, beehiiv), mono caps for developer brands (Laracon, Hookdeck), a tracked caps pill with a leading icon (Owl), outline pills in the brand colour (Reality Tools, Myte), serif labels on pills (New Campus), and a lime square with an arrow on black. He uses almost no gradients and no glow; personality comes from shape, type and one offset.
- **basement.studio** ([showcase](https://basement.studio/showcase)): live sites of their clients, measured the same way as the catalogue: E2B, Rox, Harvey, ElevenLabs, Daylight, Trunk, Speakeasy, Black Forest Labs, World Labs, Cal.com, Scale AI, Profound, Baseten, Mintlify.
- Live DesignJoy client sites measured: Laracon, Laravel Vapor, Hookdeck, Rye, beehiiv (Rodeo, New Campus and Dodo Digital no longer match the slides or did not load).

New options this added (each with a preset):

| Option | Where it came from | Measured |
|---|---|---|
| Hover "stack" | beehiiv (DesignJoy) | 6 px corners, 1 px line in its own colour; hover scales 1.02 over 125 ms ease-out and two offset layers in neighbouring hues appear behind |
| Depth "block" | DesignJoy slides (Rodeo, beehiiv) | a light grey offset with no blur behind an ink pill |
| Hover "dither" | E2B (basement) | square, Commit Mono caps 16 px, flat red; a dot texture appears on hover, no movement (250 ms) |
| Type "mono caps" | E2B, Laracon, Speakeasy, Terrafirma | mono caps on 4 of 20 client buttons, tracking 0 to 1.1 px |
| Hover "pop" | Baseten (basement) | square ink button; colour eases over 400 ms on a cubic-bezier(.75, 0, .1, .99) curve, and the button steps off a hard shadow |
| Preset "Mono caps, lit" | Speakeasy (basement) | 8 px, #2a2a2e to #1f1f22 gradient, 2 px light inset at the top, ABC Diatype Mono caps, 1.12 px tracking |

Also seen, not added: Rye swaps lime for white on hover (the wipe hover covers it); Harvey fades to grey (reads as disabled, so left out); Daylight's orange glow grows from 0 on hover (the glow hover covers it); Mintlify puts a live number in a mono chip inside the button (the split icon covers the shape).

Not reached: second-order sources for Brett are still not public (see Practitioners below).

## 1. Research done for the first version (still applies)

Research done Dec. 2026 for the studio button library. Every page below was opened that day. Sources are grouped by what they are good for, so no single brand's taste steers the result: standards, user research, design systems that publish their testing, engineering write-ups, craft practitioners, the people those practitioners learned from, and the client niche. Where sources disagree, both sides are kept.

### Anatomy and the rule for each part

| Part | Rule in this library | Source |
|---|---|---|
| Element | A link (`<a class="btn">`) when it goes to another page, a `<button>` when it does something here. They can look the same. | WAI-ARIA APG button pattern; NHS: "Do not use buttons as links"; GOV.UK start buttons are links |
| Count | One main button per screen; others are secondary or links. | NHS service manual; NN/g button styles (primary, secondary, tertiary) |
| Label | Verb plus what you get, sentence case: "Get a quote", "Send my request". Not "Submit" or "Continue". | GOV.UK ('Save and continue', 'Confirm and send'); NN/g: avoid generic labels like Continue or Next |
| Shape | Eight options (0, 4, 8, 12 px, pill, squircle, cut, tab), all closed shapes so they read as a button. | NN/g clickable elements: keep the rectangle with rounded corners; NHS: rounding made buttons "more buttony" and users did not confuse them with non-clickable parts |
| Depth | Seven options from flat to ledge and hard offset; any of them works with any fill. | NN/g: 3-D is among the strongest clickability signifiers ("one early study" saw clicks up 416%; "the effect is smaller now") |
| Size | 40 (44 on touch), 48, 56 px, and 56 px wide. | WCAG 2.2 SC 2.5.8 sets 24 by 24 CSS px as the AA floor; 44 is this library's own touch floor (opinion, above the standard) |
| Phone width | One main action may run full width (`.full`). | NHS service manual |
| Text contrast | Label at least 4.5:1 on the button; the picker computes it. | WCAG 2.2 SC 1.4.3 |
| Edge contrast | Not required when the label shows the button is there. | WCAG 2.2 SC 1.4.11 understanding, Figure 1 ("a button without a visual boundary... text is sufficient") |
| Focus | 2 px outline, 2 px out, focus colour; keyboard only (`:focus-visible`). | WCAG 2.4.7 and 1.4.11; 2.4.13 (AAA) asks for at least a 2 px perimeter with 3:1 change; NN/g recommends an outline, not colour alone; React Aria part 3 on showing the ring by input type |
| Hover and press colour | Filled buttons use `--color-primary-hover` and `--color-primary-active` (lighter on a dark main colour, darker on a light one); secondary buttons use the 8% and 10% state layers in oklch. Hover and press always differ. | kb/FOUNDATIONS.md state tokens (Material 3 values) |
| Hover | Mouse and trackpad only, inside `(hover: hover) and (pointer: fine)`, and the script ignores touch. | React Aria part 2 (hover sticks after a tap on iOS); Emil Kowalski's design-engineering skill |
| Press timing | Shows within 100 ms; holds at least 90 ms so a quick tap still reads. | NN/g button states: pressed state within 100 to 150 ms; Emil Kowalski's design-engineering skill (mirror): press feedback 100 to 160 ms |
| Press scale | 0.97. | Emil Kowalski, 7 practical animation tips: 0.97 on `:active`; his design-engineering skill (mirror): range 0.95 to 0.98 |
| Release | Action fires on release over the button; sliding off cancels, sliding back presses again. Touch keeps the pointer captured, so the script hit-tests every move. | WCAG 2.2 SC 2.5.2 Pointer Cancellation (up-event); React Aria part 1 (`:active` stays on when a finger slides off) |
| Keyboard | Space and Enter press a button, Enter a link; held keys are ignored. | WAI-ARIA APG; React Aria part 1 (ignore auto-repeat) |
| Long press | No iOS link menu or text selection on the label (`user-select: none`, `-webkit-touch-callout: none`). | React Aria part 1 |
| Sending | First press locks the button (no double sends), shows "Sending..." and a spinner, then "Sent" with a tick; width held; each step is also written to a polite status region, since a label change alone is not announced. | GOV.UK and NHS `preventDoubleClick`; NN/g loading state ("spinner animate to a check icon"); Smashing 2021 ("stop listening to click/tap after the first") |
| Unavailable | Avoid. If needed, `aria-disabled="true"` (stays focusable and announced) and the click is blocked in script; no hover change; the label uses the surface's muted text colour so it stays readable on every background. | GOV.UK: "avoid them if possible"; USWDS Disabled States Research 2023; Adrian Roselli 2024; NN/g button states |
| High contrast | In Windows forced colours every button gets a 2 px `ButtonText` border; light effects are hidden; focus uses `Highlight`. | Smashing Magazine, Guide to Windows High Contrast Mode (box-shadow and gradients become none); Firefox HCM checklist |
| Reduced motion | No movement; colour changes stay; the spinner keeps turning, slower. | WCAG 2.3.3 intent; Emil Kowalski: "fewer and gentler, not zero" (see disagreements) |
| Animating | Movement uses transform, opacity and filter. The shadow eases over 100 ms on press, which costs little on one or two buttons (opinion); Josh Comeau avoids animating it on cost grounds. | Josh Comeau, 3D button: box-shadow is "super expensive to animate" |

### Where sources disagree

- **Hover delay.** NN/g suggests a 150 to 200 ms delay before a hover change so passing the mouse across does not flicker it. Emil Kowalski's rules favour instant feedback. The library changes at once over 150 ms. Opinion: for a page with one or two main buttons, instant reads better.
- **Reduced motion.** Emil Kowalski keeps gentle opacity and colour changes; so does this library (colour stays, movement goes). Either passes WCAG.
- **Disabled buttons.** GOV.UK and USWDS say avoid them; NN/g treats disabled as a normal state. The library supports it but the picker labels it "use rarely".
- **Button colour.** CTA test write-ups disagree on colour; the stronger claim is that contrast and prominence matter, not hue (atticusli.com, expert opinion, no test data given). Not a reason to pick a colour; a reason to check contrast.
- **Press speed.** Josh Comeau presses in 34 ms (about 2 frames); NN/g and Emil give 100 to 160 ms. The library's 70 to 120 ms sits between.

### Practitioners and the sources behind them (first and second order)

- **Brett Williams (DesignJoy).** Public profiles and interviews opened (Starter Story, Rosetta, The Futur quotes, Circle, Dive Club episode page) talk about his business model, not who he learned from or button craft. His work is collected on One Page Love. No second-order list could be traced from what is published; not guessed.
- **Michael Bierut (Pentagram).** Names Massimo and Lella Vignelli (mentors for 10 years), Woody Pirtle, Armin Hofmann's *Graphic Design Manual*, Milton Glaser, S. Neil Fujita, Tibor Kalman and Raymond Loewy (The Great Discontent 2015; 99% Invisible exit interview). Principles that apply here: start simple ("take all this stuff away"), form for a purpose, and design needs a reference to carry weight. That last one backs the library's real-world cues (light on a wall, a key with a ledge) over invented effects.
- **Emil Kowalski** (design engineer): press scale, timings, when not to animate.
- **Josh Comeau**: the layered 3-D button (shadow, edge, front), which the ledge depth and ledge press follow.

### The niche: contractor and home-service sites

From two 2025 to 2026 roundups (Hook Agency, its own clients; WebCitz): the strongest sites lead with "Free Estimate" style labels in the hero, a large phone number in the header, and one-tap calling on phones. Neither counts buttons or tests sticky call bars, so treat this as common practice, not evidence. The first build's labels (Get a quote, Book a consultation, Call us) match the pattern.

### Not read (and why)

- Shopify Polaris button and common-actions pages: redirected to a general API page.
- VWO CTA guide: redirected to another domain.
- Material 3 Expressive: the pages opened describe shape-morphing buttons but give no numbers.

## Sources

- WCAG 2.2 Understanding: [2.5.8 Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html), [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [2.5.2 Pointer Cancellation](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)
- [WAI-ARIA APG Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
- NN/g: [Button States](https://www.nngroup.com/articles/button-states-communicate-interaction/), [Making Clickable Elements Recognizable](https://www.nngroup.com/articles/clickable-elements/)
- [GOV.UK Design System: Button](https://design-system.service.gov.uk/components/button/); [NHS service manual: Buttons](https://service-manual.nhs.uk/design-system/components/buttons)
- [USWDS Disabled States Research Findings 2023](https://github.com/uswds/uswds/wiki/Disabled-States-Research-Findings-2023); [Adrian Roselli, Don't Disable Form Controls](https://adrianroselli.com/2024/02/dont-disable-form-controls.html); [Smashing Magazine, Disabled Buttons](https://smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/)
- React Aria, Building a Button: [part 1](https://react-aria.adobe.com/blog/building-a-button-part-1), [part 2](https://react-aria.adobe.com/blog/building-a-button-part-2), [part 3](https://react-spectrum.adobe.com/blog/building-a-button-part-3.html)
- [Emil Kowalski, 7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips); [Emil's design-engineering skill (mirror)](https://www.ui-skills.com/skills/emilkowalski/emil-design-eng)
- [Josh Comeau, Building a Magical 3D Button](https://www.joshwcomeau.com/animation/3d-button/)
- [Smashing Magazine, Windows High Contrast Mode](https://smashingmagazine.com/2022/06/guide-windows-high-contrast-mode/); [Firefox HCM CSS checklist](https://firefox-source-docs.mozilla.org/accessible/HCMCSSChecklist.html)
- [Material 3 Expressive for Wear OS](https://android-developers.googleblog.com/2025/08/introducing-material-3-expressive-for-wear-os.html)
- [atticusli.com, CTA button colour tests](https://www.atticusli.com/blog/posts/cta-button-ab-tests-why-button-color-tests-are-worthless/)
- Michael Bierut: [The Great Discontent](https://thegreatdiscontent.com/?p=2303), [99% Invisible exit interview](https://99percentinvisible.org/episode/655-exit-interview-with-michael-bierut/transcript/)
- Brett Williams: [Starter Story](https://www.starterstory.com/businesses/design-joy/founders), [Rosetta](https://rosetta.to/person/brett-williams/2023), [One Page Love](https://onepagelove.com/authors/designjoy)
- Contractor sites: [Hook Agency 2025](https://hookagency.com/blog/hook-agencys-best-contractor-websites-2025/), [WebCitz 2026](https://www.webcitz.com/blog/best-contractor-websites/)

- Catalogue sites (opened Dec. 4, 2026): [Anthropic](https://www.anthropic.com/), [Apple](https://www.apple.com/), [Attio](https://www.attio.com/), [Audienceful](https://www.audienceful.com/), [Baseten](https://www.baseten.co/), [Cal.com](https://cal.com/), [Canopy](https://gocanopy.tech/), [Capstone Roofing](https://capstoneroofing.biz/), [Crafted](https://www.crafted.is/), [Cursor](https://www.cursor.com/), [Decimals](https://www.decimals.co/), [DesignJoy](https://www.designjoy.co/), [Dia](https://www.diabrowser.com/), [Family](https://family.co/), [Figma](https://www.figma.com/), [Glossar](https://glossar.app/), [Glossier](https://www.glossier.com/), [Granola](https://www.granola.ai/), [Lantern](https://www.lanternhq.com/), [Linear](https://linear.app/), [Luma AI](https://www.lumalabs.ai/), [Mercury](https://mercury.com/), [Nike](https://www.nike.com/), [Northeast Tomato](https://www.northeasttomato.com/), [Nothing](https://nothing.tech/), [Notion](https://www.notion.com/), [Phantom](https://phantom.com/), [Polestar](https://www.polestar.com/), [Pre-stealth](https://pre-stealth.com/), [Ramp](https://ramp.com/), [Raycast](https://www.raycast.com/), [Refactoring UI](https://www.refactoringui.com/), [Resend](https://resend.com/), [Scrolltide](https://www.scrolltide.co/), [Simile](https://www.simile.com/), [Storey Architecture](https://www.storeyarchitecture.co.uk/), [Stripe](https://stripe.com/), [Supabase](https://supabase.com/), [Tactile UI](https://tactileui.dev/), [Telli](https://www.telli.com/), [Terrafirma](https://terrafirma.inc/), [The Browser Company (Arc, Dia)](https://arc.net/), [The Roof Tiger (roofing)](https://therooftiger.com/), [Trustly](https://www.trustly.com/), [Vercel](https://vercel.com/), [Warp](https://www.warp.dev/), [Webflow](https://webflow.com/), [hover.dev buttons](https://www.hover.dev/components/buttons)
