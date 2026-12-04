# Form fields: research and decisions

Built Dec. 4, 2026, on top of the skin (`../skin`). The skin sets shape, edge weight, type, density, motion and focus colour; this file covers what only a field has.

## 1. Catalogue
123 sites visited with Playwright at 1440 px (the button catalogue's list plus home-services firms, form builders and design systems). On each, the first text field on the home page, or on the first contact, quote, demo or sign-up page it links to. 38 gave a usable form and are in `catalogue.js` with screenshots; the rest had no form within two clicks or the capture missed it.
Measured: height, radius, edge widths and colours, fill, text size, label position, required flags. Tagged by eye from the screenshot: field style, label style, how required is marked, focus look.

| Layer | What the 38 do |
|---|---|
| Field style | box 21, tint (faint fill and an edge) 11, well 4, underline 2 |
| Label | above 27, above in caps 5, placeholder only 3, left 1, inside 2 |
| Required | not marked 20, asterisk 11, red asterisk 5, "(optional)" 2 |
| Focus (first field, after keyboard focus) | edge turns colour 15, no visible change 11, halo 6, bevel 2, ring 2, yellow block 2 |
| Height | under 40 px 9, 40 to 47 15, 48 to 55 9, 56 and up 5 |
| Text size | 16 px 19, 14 px 14 (iPhones zoom into these), 12 px 2 |

Findings that changed the design:
- Over half do not mark required fields at all; a lead form with one optional phone field should say so.
- 16 of 38 use typed text under 16 px. Every option here keeps 16 px.
- 3 use the placeholder as the label (Scale, Profound, Yummygum). No option here allows it.
- 11 showed no visible focus change in our capture. Every option here draws at least 2 px.
- Home-services forms (Renewal by Andersen, Oasis, AP Remodeling, Roof Tiger) are plain boxes or wells with labels above; the craft sites add halo focus, caps labels or labels inside.

## 2. Rules (pages opened Dec. 4, 2026)
| Rule | Source |
|---|---|
| Labels visible, above the field, short, sentence case, no colon | GOV.UK Text input https://design-system.service.gov.uk/components/text-input/ |
| Size the box to the expected answer (fixed widths for postcode, phone) | same page, "Use appropriately-sized text inputs" |
| Placeholders hurt usability, worst when they replace the label; floating labels are better than that but an outside label is best if there is room | NN/g, Placeholders in Form Fields Are Harmful (2014) https://www.nngroup.com/articles/form-design-placeholders/ |
| A field's edge, bottom line or fill must reach 3:1 | WCAG 2.2 Understanding 1.4.11, figures 31 to 34 https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| Error message says what went wrong and how to fix it; never "This field is required"; keep the answers | GOV.UK Error message https://design-system.service.gov.uk/components/error-message/ |
| After a failed send, an error summary takes focus, links to each field, same wording as at the field | GOV.UK Error summary https://design-system.service.gov.uk/components/error-summary/ |
| Mark optional fields "(optional)"; never mark mandatory fields with asterisks | GOV.UK Question pages https://design-system.service.gov.uk/patterns/question-pages/ |
| Mark every required field (asterisk or "required"); marking optional too lightens the load | NN/g, Marking Required Fields in Forms (2019) https://www.nngroup.com/articles/required-fields/ |
| Check on leaving the field, not while typing; remove errors as soon as fixed; positive validation helps | Baymard, Usability Testing of Inline Form Validation (2017) https://baymard.com/blog/inline-form-validation |
| Inline validation after the answer ("after") did better than before or while typing | Wroblewski, Inline Validation in Web Forms, A List Apart (2009) https://alistapart.com/article/inline-validation-in-web-forms/ |
| `autocomplete` on personal fields | WCAG 2.2 Understanding 1.3.5 https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html |
| Focus indicator at least a 2 px perimeter, 3:1 change | WCAG 2.2 Understanding 2.4.13 (see ../skin/RESEARCH.md) |

## 3. Where sources disagree (shown in the lab, not hidden)
- Required marks: NN/g asterisks vs GOV.UK "(optional)" only. Default: both (Baymard also asks for both).
- Checking time: GOV.UK on send vs Baymard and Wroblewski on leaving. Default: on leaving; GOV.UK's is an option and its preset.
- Ticks for right answers: Baymard yes for all fields; Wroblewski found them noise on easy questions. Default: off.

## 4. Layers and why each option exists
Style (box, tint, well, underline), label (above, inside, floating, left), required (both, asterisk, optional only, word), error (below, above, bar, tint), checking (on leaving, on send, while typing), tick (off, on), focus (ring, edge, halo), width (fit the answer, full). Each option is seen in at least one catalogue form or design system; "left" stacks again under 520 px of form width.

## 5. Not settled
- The tick colour is a fixed green until the theme has a success colour.
- Floating label animation uses `:placeholder-shown`, so every field carries `placeholder=" "`.
