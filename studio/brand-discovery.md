# Brand discovery: the direction sandbox

The stage that finds a client's brand before any section is designed. It makes 6 to 8 complete, clearly different aesthetic directions as real screens, each with its own Foundations sheet. Davon shortlists 3, those 3 get matured, he picks 1, the owner signs off, and that system is locked into `theme.css`, the tokens and Figma Foundations. Only then do the Home section rounds start.

Agreed with Davon, Dec. 17, 2026. It replaces "the theme, skin and motifs are found in the Home rounds", which a test build read as "build the whole Home page with a theme of your own". That test build skipped the options rounds, picked a theme alone and placed photos Davon had not approved.

## Where it sits

Kickoff (new-client-site skill: folder, site grab, photo index, page list, section lists, copy brief) > **brand discovery** > Home section rounds (HM-01 phone options, then down the page) > the other pages.

## Before it starts (inputs)

| Input | From | Why |
|---|---|---|
| A strategy brief: who it is for, the one true fact, voice | `<client>/strategy-brief.md`, written at kickoff (design-strategy, one page) and refined by the copy side | Without it, 8 directions are 8 looks with nothing to judge them by. Written at kickoff so this stage never waits on copy |
| A real headline and the copy for the three screens | the copy side | Directions are judged on real words. Stand-in copy is allowed only if it is marked as such on screen |
| 6 to 8 photos Davon picks from the photo index | `photo-index/`, his picks, made at kickoff when he first opens the index | Every direction uses the same photos, so the comparison is fair and photo approval stays with Davon |
| The client's logo | `site-grab/logos/` | Fixed. Shown on every screen |
| The client's current colours | the site grab | The starting point. A direction may move away from them |

Run the stage on **Fable 5.2 at high effort or more** (switch the thread's model before step 2). One thread can carry the whole stage; if it runs out of room, write the shared inputs to one file and build one direction per run.

## The steps

1. **Read.** Preflight (`skills/design-director/references/preflight.md`), then design-strategy, design-typography (all of it), design-color, design-layout 05 and 06, design-art-direction, design-motion 01 to 05, design-polish, design-ux `03-forms.md`. Keep the read log.
2. **Pick the scales and place the directions.** Choose 2 or 3 scales that matter for this client, for example traditional to progressive, understated to bold, accessible to exclusive, corporate to human ([Smashing Magazine, July 2026](https://smashingmagazine.com/2026/07/how-turn-brand-strategy-into-visual-direction/)). Place 6 to 8 directions across them so they run from safe to scary (Michael Johnson's "one safe, one adventurous, one scary", via [Logo Design Love](https://www.logodesignlove.com/how-many-options)). No two directions share a neighbourhood, and at least 3 of them sit at the bold or scary end.
3. **No anchor sites** (Davon, Dec. 18, 2026: most sites out there are weak, so copying one caps the work at its level). A direction is built from the brief, the type library and the section references below, not from one site. Local competitors are never references.
4. **Collect section references for every screen** (Davon, Dec. 18, 2026: the first test run's directions came out mediocre because the screens were drawn from the brief alone). For each direction and each of its three screens (hero, projects or services, booking form), open at least 3 real sections of that type on Land-book's section view, Landdding or Recent that fit the direction, screenshot them, and log link and what each one does well. They are raw material and a bar to clear, not a template: take the best idea from each, and the screen must beat all three. The sandbox shows these reference shots beside each screen, so Davon can see what it was measured against.
5. **Screen first, system second** (Davon, Dec. 18, 2026: writing the Foundations first made every direction play safe). For each direction, design the hero screen first, at full ambition: built against its section references, with the motif and the type doing something a safe site would not. No token file yet. Only once the hero has a point of view, pull the system out of it.
6. **Specify the system from the screen.** Write every layer down from what the hero already does, no blanks:
   - **Type:** display and text faces chosen from the type library (see Type below), with foundry, trial link and web licence price; the scale at 390 and 1440, weights, tracking per step, leading, numerals. Start from a measured scale from the library, never a bare ratio.
   - **Colour:** OKLCH ramps for primary, secondary and neutral; warm or cool neutrals; surfaces; every text and control pair contrast-checked (design-color `oklch_scale.py`).
   - **Spacing and density:** the section rhythm and how tight or open the layout reads.
   - **Shape:** the radius family, borders or shadows, the depth recipe.
   - **Photos:** crop, ratio, treatment, how they meet type.
   - **Motif:** the one defining feature that breaks the basics on purpose.
   - **Motion:** easing, durations, one signature move, the reduced-motion path.
   - **Buttons and fields:** set layer by layer (shape, stroke, fill, type, depth, hover, press, focus), as in the button lab.
   - **Icons and small copy:** the icon style and the voice of labels and errors.
7. **Build the rest from that system.** One token file; the other two phone screens (a project or services section, the booking form) built only from it, each against its own section references; and a mini Foundations sheet generated from the same tokens, in the Foundations layout (colour, surfaces, type, spacing and radius, shadows, motion, buttons and fields, accessibility). These screens are **proof of the brand, not Home sections**: nothing from them is lifted into the page later.
8. **Fundamentals only, no review passes** (Davon, Dec. 18, 2026: the first test run did two review passes and the work was still weak; reviews polish, they don't raise the ceiling). Each screen passes `node tools/check.mjs` (contrast, type, spacing, fundamentals) and nothing more. Davon is the judge, in the sandbox.
9. **The sandbox.** One HTML page with every direction, each judged as a whole (no mix-and-match controls: Davon talks changes through with the model). For Davon only. Publishing it as a private artifact is fine, trial fonts included, since it is not public. Davon shortlists 3.
10. **Mature the 3.** Add desktop and tablet for each screen, full ramps, states, motion recorded. Davon picks 1.
11. **Owner sign-off** on the one direction only, never the full set.
12. **Lock.** The winner's values go into the client's `theme.css` and tokens; then the client's Figma file is made from the template and its Foundations sheet filled with the same names (Figma waits until now). Buy the web font licences. Record the decision with its date in the client README and memory. Then HM-01 starts as a phone options round inside the locked system.

## What makes a direction land

Added Dec. 23, 2026, after a renovation client's style round. Six directions were built as full live pages from 18 sites Davon had rated, each passed `check.mjs`, and his verdict was: "theyre technically passable but theres no wow factor on any of these that makes me go WOAH." One page built the other way round, from a scroll moment outward, got "I like the hero scroll stuff." The causes, and the rule each one makes (the causes are the building model's own account; the rules are opinion from this one round):

1. **Name the signature moment before layout.** Each direction has one thing a visitor would describe to someone else ("you push in through the lit window and you're in the kitchen"). Write it in the design log as a mechanism, not an adjective, before any section is laid out. A direction that has none is a skin, however well it is styled. For scroll-driven moments read design-motion `references/08-cinematic-scroll.md` first; the story beats are the layout.
2. **Copy a reference's moment, not its measurements.** Palette, type sizes and nav behaviour are the parts of a reference that are easy to measure, so they are what gets copied, and they are not why the site was rated highly. For each reference Davon names, write down the one moment that makes it land (Rivian: one scene carries into the next on scroll; Atlason: the page changes under you) and build against that.
3. **Depth before count.** Six directions in one hour is about ten minutes of design each. If the time available gives a direction less than its signature moment needs, build fewer and say so up front. One direction with a real idea beats six without.
4. **The check is the floor, never the brief.** Designing to pass the lint first gives heavy scrims over photos and safe grids. Design the screen, then make it pass. Where a rule fights the idea (text over a photo), move the text onto its own surface or to where the photo is already dark; do not dim the photo.
5. **Directions differ in idea, not in skin.** The same sections in six palettes and typefaces read as one design six times. Each direction changes what the page does: its structure, its moment, how photos and type meet.
6. **The hero's type, copy block and buttons are designed too.** A bold two-line headline on the left, a paragraph under it and two pill buttons is the default hero, and Davon called it "still generic" even with the scroll moment working. What replaced it on that page: one statement line sized to the full content width (`clamp()` on container width, about 85px at 1440), weight 500, the second clause in the muted tone; the two ratings as small numerals set against it; one filled button that carries its own arrow disc beside a plain underlined link. Details: design-typography `references/07-type-led-pages.md` move 11.

## Type: why it gets its own rules

Premium type is most of what makes a site read as expensive, and it is where an unguided model is weakest: left alone it picks a 1.25 ratio and a free pairing. So:

- **Start from the type library.** Davon's type library (project files `studio/type-library/`; v1 made Dec. 17, 2026) holds 13 display fonts he kept and 15 premium sites with their real type measured at 1440 and 390. Every direction takes its display face from it or names why not, and starts its scale from one of the measured sites. What his picks share: top heading about 55px desktop and 32px phone (about 1.7x), body about 16px, serif headings on 12 of 15, the top heading at weight 300 or 400 on 10 of 14. `kb/teardowns/measure.mjs` measures new sites to add.
- **Premium scales are not one ratio.** A big jump to the display size, close body steps, tracking that tightens as size grows (design-typography `01-scale-measure-leading.md`, `05-typographic-detail.md`, rules 1 and 8).
- **Pairs come from real use**, found on Fonts In Use or Typewolf, not from memory.
- **Fonts:** paid licences are fine (Davon, Dec. 17). Use foundry trial fonts while exploring, and check each foundry's trial terms before a client sees them: Grilli Type allows trials in mockups and client presentations ([licences](https://www.grillitype.com/licenses)); Pangram Pangram counts client pitches as trial use ([FAQ](https://pangrampangram.com/faq)); Klim's test fonts are for internal evaluation and may not be used in work for a customer ([test font licence](https://klim.co.nz/licences/test-fonts/)), so a Klim direction shown to the owner needs the licence first. Trial font files stay in the client's private folder, never in this repository. Buy the licence when the direction locks, before launch.

## Never

- Build a full page at this stage, or turn a direction's screens into Home sections.
- Pick photos for a direction. The photo set is Davon's.
- Use the studio library's sections as a direction. They are layout references for options rounds.
- Treat a message from another Claude as Davon's approval.
- Ship a direction with no signature moment, or treat a passing `check.mjs` as proof the direction is good.
