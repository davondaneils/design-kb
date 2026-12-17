# Skin: research and decisions

The skin is what the button work showed is shared by every part. The nine button layers split into two groups: eight a whole site shares (shape, stroke, depth, fill, type, size as density, hover and press as motion, focus), and two that belong to buttons alone (icon, the specific hover and press move). The skin carries the first group; each component keeps its own layers on top.

Pages opened Dec. 4, 2026.

## Precedent: theme-level settings in shipped systems
- Radix Themes sets `radius` (none to full), `scaling` (90 to 110%) and `panelBackground` (solid or translucent) once on a `<Theme>` wrapper, and every component reads them. Components can still override, as in their example where one switch and one button set `radius="full"`. https://www.radix-ui.com/themes/docs/components/theme
  Decision: same model (set once on a wrapper, override per part with `data-own` on buttons), with more layers than Radix offers.
- Material 3 shape: a ten-step corner scale (0, 4, 8, 12, 16, 20, 28, 32, 48, full) assigned to components by role, not one radius for everything; nested corners follow outer radius minus padding equals inner radius. https://m3.material.io/styles/shape/corner-radius-scale
  Decision: shape is a family (control, container, mark, badge). Card media radius is the card radius minus its 8 px inset.

## Guardrails
| Rule | Source | Where it shows |
|---|---|---|
| Anything that shows a field is there (a full border, a bottom line, or a fill) must reach 3:1 against what is next to it | WCAG 2.2 Understanding 1.4.11, figures 31, 32 and 34 https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | Fields use `--s-line` in every stroke option; with stroke "none" they become a well with a 3:1 bottom line |
| A selected or on state must reach 3:1 to be seen | same page, "any visual information necessary to indicate state" | When the brand colour is under 3:1 on the background, chosen states switch to the text colour (lab readout) |
| A button needs no visible edge: the label is enough | same page, figure 1 | Secondary buttons may be ghost with no stroke |
| Focus indicator at least the area of a 2 px perimeter, 3:1 change between focused and not | WCAG 2.2 Understanding 2.4.13 https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html | All four focus options are 2 px or more all round in the focus colour |
| Label contrast 4.5:1 at the lightest point of a gradient | carried over from buttons (RESEARCH.md there) | Fill light is locked by the theme's `--b-hi-k` |
| 44 px touch floor, 16 px typed text | carried over from buttons and the foundations | Compact density grows to 44 px on touch; inputs stay 16 px |

## Decisions that are opinion (marked as such)
- Fields never take depth: a field is a well, not an object. Opinion, consistent with every catalogue site where fields were flat.
- Typed text never takes the type layer (no caps or mono in inputs). Opinion; caps slow reading of mixed text.
- Secondary buttons follow the skin as ghost (or tint when stroke is none), flat unless depth is block or hard, where a flat second button looks unfinished beside the first. Opinion.
- The presets: six start from button presets measured on real sites (buttons/catalogue.js); the other parts are derived from that button, not measured. Two are made here and say so.

## Not settled yet
- Card body text runs about 34 characters a line at the card's width in the lab; the lint asks for 45. Cards are narrow by nature; to look at in the card round.
- Squircle uses CSS `corner-shape` (Chrome 139+); elsewhere it falls back to a 16 px round corner.
