# Buttons: what the rules are and where they come from

Research done Dec. 2026 for the studio button library. Every page below was opened that day. Sources are grouped by what they are good for, so no single brand's taste steers the result: standards, user research, design systems that publish their testing, engineering write-ups, craft practitioners, the people those practitioners learned from, and the client niche. Where sources disagree, both sides are kept.

## 1. Anatomy and the rule for each part

| Part | Rule in this library | Source |
|---|---|---|
| Element | A link (`<a class="btn">`) when it goes to another page, a `<button>` when it does something here. They can look the same. | WAI-ARIA APG button pattern; NHS: "Do not use buttons as links"; GOV.UK start buttons are links |
| Count | One main button per screen; others are secondary or links. | NHS service manual; NN/g button styles (primary, secondary, tertiary) |
| Label | Verb plus what you get, sentence case: "Get a quote", "Send my request". Not "Submit" or "Continue". | GOV.UK ('Save and continue', 'Confirm and send'); NN/g: avoid generic labels like Continue or Next |
| Shape | Pill (full), rounded (12 px) or near-square (4 px), all from the FOUNDATIONS radius family; all keep a closed shape so it reads as a button. | NN/g clickable elements: keep the rectangle with rounded corners; NHS: rounding made buttons "more buttony" and users did not confuse them with non-clickable parts |
| Depth | Lit and Raised add a 3-D cue; Flat relies on colour and label. | NN/g: 3-D is among the strongest clickability signifiers ("one early study" saw clicks up 416%; "the effect is smaller now") |
| Size | 56 px main, 44 px small. Text links 44 px tall to tap. | WCAG 2.2 SC 2.5.8 sets 24 by 24 CSS px as the AA floor; 44 is this library's own touch floor (opinion, above the standard) |
| Phone width | One main action may run full width (`.full`). | NHS service manual |
| Text contrast | Label at least 4.5:1 on the button; the picker computes it. | WCAG 2.2 SC 1.4.3 |
| Edge contrast | Not required when the label shows the button is there. | WCAG 2.2 SC 1.4.11 understanding, Figure 1 ("a button without a visual boundary... text is sufficient") |
| Focus | 2 px outline, 2 px out, focus colour; keyboard only (`:focus-visible`). | WCAG 2.4.7 and 1.4.11; 2.4.13 (AAA) asks for at least a 2 px perimeter with 3:1 change; NN/g recommends an outline, not colour alone; React Aria part 3 on showing the ring by input type |
| Hover and press colour | Filled buttons use `--color-primary-hover` and `--color-primary-active` (lighter on a dark main colour, darker on a light one); secondary buttons use the 8% and 10% state layers in oklch. Hover and press always differ. | kb/FOUNDATIONS.md state tokens (Material 3 values) |
| Hover | Mouse and trackpad only, inside `(hover: hover) and (pointer: fine)`, and the script ignores touch. | React Aria part 2 (hover sticks after a tap on iOS); Emil Kowalski's design-engineering skill |
| Press timing | Shows within 100 ms; holds at least 90 ms so a quick tap still reads. | NN/g button states: pressed state within 100 to 150 ms; Emil Kowalski's design-engineering skill (mirror): press feedback 100 to 160 ms |
| Press scale | Squish 0.96, arrow 0.98; Spring pop 0.94 is outside the usual range on purpose (the playful option). | Emil Kowalski, 7 practical animation tips: 0.97 on `:active`; his design-engineering skill (mirror): range 0.95 to 0.98 |
| Release | Action fires on release over the button; sliding off cancels, sliding back presses again. Touch keeps the pointer captured, so the script hit-tests every move. | WCAG 2.2 SC 2.5.2 Pointer Cancellation (up-event); React Aria part 1 (`:active` stays on when a finger slides off) |
| Keyboard | Space and Enter press a button, Enter a link; held keys are ignored. | WAI-ARIA APG; React Aria part 1 (ignore auto-repeat) |
| Long press | No iOS link menu or text selection on the label (`user-select: none`, `-webkit-touch-callout: none`). | React Aria part 1 |
| Sending | First press locks the button (no double sends), shows "Sending..." and a spinner, then "Sent" with a tick; width held; each step is also written to a polite status region, since a label change alone is not announced. | GOV.UK and NHS `preventDoubleClick`; NN/g loading state ("spinner animate to a check icon"); Smashing 2021 ("stop listening to click/tap after the first") |
| Unavailable | Avoid. If needed, `aria-disabled="true"` (stays focusable and announced) and the click is blocked in script; no hover change; the label uses the surface's muted text colour so it stays readable on every background. | GOV.UK: "avoid them if possible"; USWDS Disabled States Research 2023; Adrian Roselli 2024; NN/g button states |
| High contrast | In Windows forced colours every button gets a 2 px `ButtonText` border; light effects are hidden; focus uses `Highlight`. | Smashing Magazine, Guide to Windows High Contrast Mode (box-shadow and gradients become none); Firefox HCM checklist |
| Reduced motion | No movement or light on the live site; the spinner keeps turning, slower. | WCAG 2.3.3 intent; Emil Kowalski: "fewer and gentler, not zero" (see disagreements) |
| Animating | Movement uses transform, opacity and filter. The shadow eases over 100 ms on press, which costs little on one or two buttons (opinion); Josh Comeau avoids animating it on cost grounds. | Josh Comeau, 3D button: box-shadow is "super expensive to animate" |

## 2. Where sources disagree

- **Hover delay.** NN/g suggests a 150 to 200 ms delay before a hover change so passing the mouse across does not flicker it. Emil Kowalski's rules favour instant feedback. This library plays the wall light at once but it is slow and soft; Darken and Lift change at once. Opinion: for a page with one or two main buttons, instant reads better.
- **Accelerating exits.** Emil Kowalski: never use ease-in for UI. Material and our "Wall light on tap" let the light speed up as it leaves after a long hold. Kept, because it is the light leaving, not the button moving.
- **Reduced motion.** Emil Kowalski keeps gentle opacity and colour changes; this library goes further and drops the light too, keeping only the spinner. Either passes WCAG.
- **Disabled buttons.** GOV.UK and USWDS say avoid them; NN/g treats disabled as a normal state. The library supports it but the picker labels it "use rarely".
- **Button colour.** CTA test write-ups disagree on colour; the stronger claim is that contrast and prominence matter, not hue (atticusli.com, expert opinion, no test data given). Not a reason to pick a colour; a reason to check contrast.
- **Press speed.** Josh Comeau presses in 34 ms (about 2 frames); NN/g and Emil give 100 to 160 ms. The library's 70 to 120 ms sits between.

## 3. Practitioners and the sources behind them (first and second order)

- **Brett Williams (DesignJoy).** Public profiles and interviews opened (Starter Story, Rosetta, The Futur quotes, Circle, Dive Club episode page) talk about his business model, not who he learned from or button craft. His work is collected on One Page Love. No second-order list could be traced from what is published; not guessed.
- **Michael Bierut (Pentagram).** Names Massimo and Lella Vignelli (mentors for 10 years), Woody Pirtle, Armin Hofmann's *Graphic Design Manual*, Milton Glaser, S. Neil Fujita, Tibor Kalman and Raymond Loewy (The Great Discontent 2015; 99% Invisible exit interview). Principles that apply here: start simple ("take all this stuff away"), form for a purpose, and design needs a reference to carry weight. That last one backs the library's real-world cues (light on a wall, a key with a ledge) over invented effects.
- **Emil Kowalski** (design engineer): press scale, timings, when not to animate.
- **Josh Comeau**: the layered 3-D button (shadow, edge, front), which the Raised finish follows in spirit.

## 4. The niche: contractor and home-service sites

From two 2025 to 2026 roundups (Hook Agency, its own clients; WebCitz): the strongest sites lead with "Free Estimate" style labels in the hero, a large phone number in the header, and one-tap calling on phones. Neither counts buttons or tests sticky call bars, so treat this as common practice, not evidence. The first build's labels (Get a quote, Book a consultation, Call us) match the pattern.

## 5. Not read (and why)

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
