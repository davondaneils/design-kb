# 08 Cinematic scroll pages

Pages where scroll drives a film, a pinned object or a sequence of chapters: product reveals, launches, studios, hospitality, luxury goods. Research and sources: `kb/research/motion/08-cinematic-scroll.md` (Scrolltide's 128 templates and eBook samples, motionin.design, easings.net; accessed 2026-10-23). Those sources are tier 5 practitioner libraries; their recordings are inspectable builds, and every value below that is not from FOUNDATIONS is marked opinion or credited.

## 1. Fundamentals (non-negotiable, check first)
Everything in design-motion section 1 still applies. On a cinematic page these are the ones that fail:
1. **The scene must earn its place.** Before building one, answer "should this scene exist at all?" (Scrolltide's stage 6 question). It exists only when the motion shows something a still cannot: how a thing opens, how it is built, what it looks like from the other side, how a space feels to walk through. Atmosphere alone is a still.
2. **Three moments move, no more.** Name the three scroll moments that move before building; the rest of the page is still (Scrolltide's stage 5 decision, "which three moments move"). Opinion: a renovator, clinic or law firm page usually needs one.
3. **The first paint is visible.** The hero headline never starts at opacity 0 (it hides the LCP element); if it moves, it moves by transform only (Scrolltide build spec; web.dev LCP). A frame sequence shows its first frame as a real `<img>` poster before the canvas takes over.
4. **Scroll stays native.** Scroll is the playhead, never a hijacked wheel (03, "never scroll-jack"). Pinned stages use `position: sticky` and native scroll; no smooth-scroll library.
5. **Reduced motion gets the story, not the film.** Each chapter shows its key still with its copy; the pinned stage becomes a stacked series of stills; crossfades replace travel; nothing flashes to black (03; motionin "Iris" reduce path).
6. **The phone gets a plan.** 3D and frame sequences have a budget and a fallback for a stranger on a slow phone (Scrolltide stage 7). Opinion: hero plate and first frames under 2 MB total (Scrolltide chapter 12, "the two-megabyte hero"), frames lazy-decoded past the first chapter.
7. **Text over motion passes contrast on the worst frame**, not the poster (design-art-direction `references/03-composition-and-overlays.md`).

## 2. Decision rules

**Pick the mechanism**
| You want | Mechanism | Why |
|---|---|---|
| A continuous camera move or an object taken apart, scrubbed both ways | Decoded image sequence (WebP frames) drawn to a canvas, indexed by scroll progress | Full quality at every position; seeking a compressed video stutters and blurs on keyframes (Scrolltide: Ora, Knoll, Rann Mahal) |
| A short hero moment that ends still | Video that plays once and **holds its own final frame** | The join never shows and the product ends perfectly still (Scrolltide: Toucan, Eagle, Solis) |
| A loop that runs behind content | Seamless loop: last frame matches the first, re-encoded; or a boomerang that reverses | A mismatched loop cuts on the seam every cycle (Scrolltide eBook, "what breaks"; Stillbloom) |
| Two clips in sequence | Hand over at a shared seam frame | The ride never cuts (Scrolltide: Marlin) |
| A state the person triggers (open, reveal, confirm) | Play the clip to its end; do not scrub it | It lands instead of bouncing (Scrolltide: Poste) |
| Chapters about one object | Pinned stage: the object stays, the copy changes, with a chapter counter and a progress rail | One idea per screen, the picture never shares the screen with a second idea (Valmora, Ora recordings) |
| A soft ground behind text | A still, or a GPU shader loop that pauses off screen, with dithering instead of banding | Weighs less than a video of the same thing (Scrolltide shaders) |

**Make the frames** (when generating stills or clips)
- **Plate and layout are two assets.** From one comp, the plate keeps the composition with every word, button and logo removed and the background rebuilt (it ships); the layout keeps all text and UI at exact position on flat `#000000` (it is only measured). Ask the model to rebuild what was behind removed items, not to zoom, not to re-typeset, and attach the original file, not a screenshot (Scrolltide eBook p97).
- **Prompt in photographer's slots**: subject, lens (85mm f/2.0 for real depth), light (one hard rim, "no fill"), material, background as the page's ground hex, composition (subject to one side, the headline side "empty and unlit"), then negatives (no text, no logos, no watermark). Iterate composition, then light, then material, colour last (Scrolltide eBook p85).
- **One change between frame A and frame B**: camera closer, light changes, object rotates 20 degrees at most, or something opens. Three changes and the generator dissolves between them (Scrolltide eBook p121).

**Easing on a cinematic page**
- Scrubbed by scroll: `linear` mapping from progress to frame or pose (expert move 10). Smooth the input, not the curve: a damped follow toward the scroll target (Scrolltide: Threshold) is fine; an ease on top fights the reader.
- Played reveals on a marketing page: `--ease-reveal` (easeOutQuint `cubic-bezier(0.22, 1, 0.36, 1)`, FOUNDATIONS v0.4.5), which is 97% settled at half time against 89% for `--ease-enter`, so the screen goes still sooner. Triggered states and UI keep the other tokens.
- A card that grows from its rectangle to the viewport and back (FLIP): `--ease-standard`, or easeInOutCubic `cubic-bezier(0.65, 0, 0.35, 1)` as the motionin sections use (opinion).
- Never Back, Elastic or Bounce on a calm brand (they overshoot), and never on opacity or colour (expert move 3).

## 3. Expert moves
1. **Copy changes sides so the subject is never covered.** Each chapter's text alternates left and right of the film (Scrolltide: Rann Mahal).
2. **Pin callouts to points in the source frame**, not to the viewport, so they stay on the subject at any crop (Scrolltide: Katana).
3. **Scroll poses, it does not move.** The object stays dead centre while the page travels past it, then docks into a DOM slot when its section arrives (Scrolltide: Vesper).
4. **Debris passes in front only after it clears the hero's outline** (Scrolltide: Plinth).
5. **Copy waits for the arrival.** In a walk-through, the words stay hidden until most of the move is done, so the reader watches, then reads (Scrolltide: Threshold).
6. **Hold a chapter at rest.** Each chapter has a dwell range (opinion: about 30% of its scroll length) where nothing moves, so the copy can be read without the picture changing under it.
7. **Idle has a cadence.** A character or object left alone drifts on its own after a pause (Scrolltide: 9 seconds, Amble) and its idle motion is speed-limited to the rate it was drawn (Marmalade). Opinion: on a calm brand, nothing idles.
8. **Swap under cover.** To change a full-bleed image, close to black (an iris, a wipe), swap unseen, open; the title lands a beat later. Under reduce, a slow crossfade that never goes black (motionin: Iris).
9. **Lay text out once at its final size** before animating its container, so it never rewraps mid-move (Scrolltide: Expanded Cards).
10. **One loop owns the scene.** A single `requestAnimationFrame` loop drives every pose; a library may own only the text (motionin: Iris). Two clocks drift.
11. **Snap carousels and walls to a slot** after any scroll or drag so they never rest mid-angle (motionin: curved wall).
12. **Emit by distance, not time.** Trails and particle emitters spawn every N pixels of pointer travel, so spacing stays even at any speed (Scrolltide: Image Trail; motionin).
13. **Container units for composed scenes.** Size a framed composition in `cqi` so the whole scene scales with its frame (Scrolltide: Lodestar).
14. **Video lazily, by intersection.** Preview video `preload="none"`, started by an IntersectionObserver with a 200px root margin and paused off screen (Scrolltide build spec).
15. **No scrim only when the plate was made for type.** A plate with an unlit empty third can carry type with no overlay; otherwise run the overlay check (Scrolltide: Auralis, Arbor; design-art-direction 03).
16. **Know the effect before building it.** Reflection needs an environment map and has no hue; diffraction is a repeating spectrum from regular grooves and needs only a 2D shader; thin film is one non-repeating sweep through hue. The wrong guess ships hundreds of KB of 3D for a 2D effect (Scrolltide eBook p273).
17. **One object can carry two sections.** When two neighbouring sections each show the same kind of object (a phone, a product), fly one object from the first place to the second as the page scrolls, instead of showing two (owner direction, Flagship sales page, 2026-12-13). Keep the layout as it is and let the object cross the words: in front of all text, under the fixed top bar. Do not rearrange a section to clear its path (owner correction, same date: "it's fine if it goes over the words"). Opinion: time the crossing late, so the next heading is read before it is covered. Move 1 still holds for a film that stays pinned.
18. **The path bows.** A travelling object follows a curve and leans into the move, never a straight line (owner correction, 2026-12-13: "a bit curved so it looks natural"). Opinion, from that build: a sag of at most 6% of the screen height and a lean of about 4 degrees read as weight without looking thrown.
19. **One column still gets the one object.** Wide and small screens are two designs of the same idea, not one with the travel and one without (owner correction, Flagship sales page, 2026-12-13: "I still expect it to be the one phone on mobile. But it's only one column, so it doesn't move right to left."). In one column the object has nowhere sideways to go: it holds, lifts, turns over and sets down as soon as its place in the next section is whole on the screen (above a fixed bottom bar), then hands back to the page. Built on that page at 390x844: the flight takes 896px of scroll and the phone sets down with its top 193px from the top of the screen. Opinion, from that build: a heading that would sit behind the object waits and fades in the moment its last line is clear of the object, and the lean is dropped when there is no sideways move. Only reduced motion keeps one object per section. When an owner says an element "stays where it is" on a phone, ask whether that means no travel or no sideways move before building; the first reading cost a round here.
20. **A swap between two copies is only invisible if both are drawn the same way.** Measured on that page in Chromium and WebKitGTK, by pixel compare at four screen sizes: hold the travelling copy in the first object's exact box, at its scale and on whole pixels, with no filter and no transform on its container; at the landing lay it out in the exact resting place with no transform left; set `will-change` only while it is still moving. In WebKit, also stop any animation that runs underneath the covering face: a running transform animation under it made WebKit draw the face as a separate scaled picture (8,992 pixels differed at the swap; 156 with the animation stopped).
21. **A real object turns like the real object.** A half turn with a second face on the back is a card flip. A phone has one screen, so a half turn that lands on "a screen on the back" breaks the object (owner correction, Flagship sales page, 2026-12-13: "if it only rotates 180 degrees, why is there a screen on the back?"). Turn it the full 360 degrees: draw its true back (same frame, a plain plate, the camera, no maker's mark), and change what is on the screen while the back faces the reader. Built on that page: the turn took 64% of the flight instead of 52%, because a full turn is twice the angle in the same scroll. Opinion: before animating any real thing, ask what its other side looks like.
22. **A page that obeys reduced motion must say so when it is being judged.** With the system setting on, `prefers-reduced-motion: reduce` matches and a well-built page shows its still version ([MDN, prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion); on an iPhone the setting is Settings, Accessibility, Motion, Reduce Motion, [Apple Support](https://support.apple.com/en-us/111781)). An owner reviewing on their own phone then sees no motion at all and reads it as broken (reported on that page, 2026-12-13: "None of the animations on the page are working"). In a review sandbox, show a plain note on screen whenever the still version is being shown and name the setting. When someone reports that nothing animates, check this before anything else: it is the only switch that stops everything at once. The live page keeps the still version without a note.

## 4. Do and don't
- Do: one pinned stage where a kitchen goes from bare studs to finished room in four chapters, copy alternating sides, a "02 / 04" counter. Don't: four different devices (a phone, a chart, a mockup, a photo) for the same four steps.
- Do: a hero clip that plays once and holds the finished room. Don't: a looping hero that cuts every six seconds.
- Do: a frame sequence with a real poster image and the H1 as live text, visible at first paint. Don't: a preloader that hides the headline until 240 frames decode.
- Don't copy from these libraries: countdown banners, mid-scroll pop-ups, count-up stats, smooth-scroll hijacking, cursor toys as the hero's point (opinion; `kb/research/motion/08-cinematic-scroll.md` section F).

## 5. Spec it as values
Hand a cinematic build over as a spec of values, not adjectives: design-playbook-landing `references/build-spec.md`.
