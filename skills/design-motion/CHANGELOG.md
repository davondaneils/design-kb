# design-motion changelog

## 0.3.3 draft (2026-12-15)
- `references/08-cinematic-scroll.md`: expert moves 28 to 30, from the owner's corrections on the Flagship sales page's photo edit picture (one photo that a cursor taps and edits into the finished one): the cursor is on the picture from the first frame and the brand's mark is the working state; light that reveals the picture is the load and light laid over it is decoration, with the mask and band geometry that keeps them together (checked in Chromium and WebKitGTK); a picture's motion is tuned on the picture alone.

## 0.3.2 draft (2026-12-14)
- `references/08-cinematic-scroll.md`: expert moves 23 to 25, from the owner's direction on the Flagship sales page (a choice among three looks shown as a carousel with the selection kept) and from that build's checks in Chromium and WebKitGTK: the items travel through one front place, too few items wrap behind and never fade at the edge, a small fading label gets its own layer. The three versions were in a review sandbox, not yet judged by the owner.
- `references/08-cinematic-scroll.md`: move 23 corrected the same morning (owner correction): the first turntable was too fast and its stop and go felt odd. A picture that plays on its own is not timed like a response to a tap; judge it by top speed. Three slower builds recorded with their numbers, not yet judged by the owner.
- `references/08-cinematic-scroll.md`: move 23 completed with the owner's verdict (owner correction): he chose the stepped slower build over the unbroken turn and the turning items, and asked for a longer stop on each option. Shipped numbers recorded (1200ms turns, 900ms holds); a caption and a result tag that share one spot take turns.
- `references/08-cinematic-scroll.md`: expert move 26 (owner correction, the same day): the one phone flight had stayed in its sandbox behind an unanswered question while two other releases went out, and the owner reported it as gone from the page. Every release note names what is still sandbox only; a sandbox effect is ported without redesign (same place in the cascade, same selectors, the script switches its own styles on) and proved by comparing state and pixels with the sandbox, and the still page with the release before it.
- `references/08-cinematic-scroll.md`: expert move 27 (owner correction, the same day): the flight between two sections took too long because its moves ran one after another and it waited for a sticky place to stick, so it landed after the next heading had left the screen. The moves now overlap, the object sets down on its place while the place is still rising, and the flight is measured in pixels of scroll against the heading before it is built. Move 17's opinion to time the crossing late is withdrawn.

## 0.3.1 draft (2026-12-13)
- `references/08-cinematic-scroll.md`: expert moves 17 to 20, from the owner's corrections on the Flagship sales page (one object that travels between two sections, in front of the words, on a curved path, wide screens only) and from pixel compares of the two swaps in Chromium and WebKitGTK.
- `references/08-cinematic-scroll.md`: move 19 corrected the same day (owner correction): one column still gets the one travelling object, with no sideways move; only reduced motion keeps one object per section. The first version of the move wrongly kept phones on two objects.
- `references/08-cinematic-scroll.md`: moves 21 and 22, from two more owner reports on the same build: a real object turns the full way and shows its true back (no card flip), and a review sandbox says on screen when reduced motion is showing the still page.
- `references/08-cinematic-scroll.md`: move 19 extended (owner correction): after a travelling object sets down in one column, the heading goes beneath it, where the eye goes next; never slow the scroll to buy reading time.
- `references/08-cinematic-scroll.md`: move 21 extended (owner request): the true back carries the brand's own mark where a maker's mark goes, and a shine stays on the mark only, set from the turn angle and not from a clock.

## 0.3 draft (2026-10-23)
- New `references/08-cinematic-scroll.md`: scroll-driven films, frame sequences, pinned stages and chapters. Fundamentals (the scene must earn its place, three moments move, visible first paint, native scroll, reduced motion tells the story, a phone budget, contrast on the worst frame), a mechanism picker, making the frames (plate and layout, photographer's slots, one change between frames), easing on a cinematic page, 16 expert moves. From Scrolltide, motionin.design and easings.net (`kb/research/motion/08-cinematic-scroll.md`). Not yet through critic or tester.
- `--ease-reveal: cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint) added for marketing reveals, FOUNDATIONS v0.4.5; in the SKILL token block, `assets/motion-tokens.css` and `motion-audit.mjs`.

## 0.2 (2026-10-10)
- Render-tested on the coffee landing page and the Tally dashboard (`kb/tests/design-motion.md`, run 2): 16 animations added, filmed in both motion settings, all on the tokens; lint PASS before and after on both pages.
- Fundamentals fix: easing tokens renamed `--easing-*` to `--ease-*` to match FOUNDATIONS (a gate miss in v0.1); `--motion-scale` renamed `--duration-multiplier`; `--motion-hover/enter/exit` pairs added.
- New fundamental 11 (filmed, not assumed); fundamentals 4, 6, 8 and 10 sharpened (tokens in scripts and a curve on every transition entry, linear for time axes, WCAG 2.2.2 covers auto-updating content, numbers and charts never animate on arrival).
- New expert moves 17 to 22: linear time axes, the two-transform wipe, animate the change not the arrival, fade-through under reduce, modality-aware dialogs, review hooks open settled.
- New `references/07-motion-on-real-pages.md` (data and live numbers, label swaps, dialogs, filming), with measured exemplar values from the teardowns.
- New `assets/motion-audit.mjs`: films each scenario under no-preference and reduce and fails off-token durations or curves, animated layout or shadow, movement under reduce, and animated keyboard paths.
- Reference 04: number changes and the add-to-cart example use fade-through and digit roll. Research notes 02, 03, 06 corrected after the critic's citation re-fetch.

## 0.1 (2026-10-09)
- First release. SKILL.md (fundamentals gate, shared tokens, decision rules, 16 expert moves, spec format, review checklist) plus references 01 to 06 and `assets/motion-tokens.css`.
- Built on the design-kb shared foundation contract v0.1: duration tokens `--duration-instant/fast/base/slow/page` at 100, 150, 200, 300, 400 ms (low end of each band); easing `--easing-standard`, `--easing-enter`, `--easing-exit` with the contract's Material 3 curves.
- Critic fixes applied (see `kb/reviews/design-motion.md`): dialog `@starting-style` cascade, hover color outside reduced-motion block, WCAG 1.4.13 tooltips, keyboard rule narrowed, exit-easing consistency.
- Tester gaps fixed (see `kb/tests/design-motion.md`): native spring mapping (SwiftUI, Compose), audit severity order.

**Review interval:** 6 months (next due 2026-04-09 + 6 months = 2027-04-09). Reason: mixed area. Principles and timing are foundations (yearly), but browser support for View Transitions (cross-document), scroll-driven animations (Firefox), `interpolate-size` and the Motion library API move fast.

**Recheck at next review:**
- Cross-document View Transitions support in Firefox; scroll-driven animations in Firefox stable; `interpolate-size` Baseline status.
- Material 3 Expressive motion tokens for changes; Motion library defaults (`bounce`, `visualDuration`).
- WCAG 3 drafts for any motion requirement changes.
- Verify the shared-axis 30 px slide distance against MDC `SlideDistanceProvider`.

**Related skills:** design-ux, design-layout, design-color, design-typography, design-graphic, design-frontend, design-search, design-copy; user skills website-strategy, copywriting, sales-funnels.
