# design-kb

A knowledge base that teaches Claude web, app and graphic design. It is built by the subagents in `.claude/agents/` and shipped as Claude skills in `skills/` (also exposed in `.claude/skills/`, so every skill shows in a session's skill list).

## Doing a design job? Start here
Any page, screen, brand, font, color, motion or "make it better" request, in this repo or on project files elsewhere:
1. Load the **design-director** skill and read `skills/design-director/references/preflight.md` before any decision. It gives the read order, the trigger table (a font decision means design-typography first; a cinematic page means design-motion 08 and the Scrolltide components, shaders and UI first) and the read log you keep in `design-log.md`.
2. Where every resource lives (Scrolltide, easings.net, teardowns, patterns, galleries, tools): `skills/design-director/references/resource-index.md`.
3. Hand over only after `node tools/check.mjs <page.html>` exits 0 (run `npm ci` in `tools/` once), the judged steps in its report are done, and a fresh-context critic has passed it or the hand-over says "gate not claimed: self-review only".
4. When Davon corrects something, write the lesson back into the skill it belongs to in the same job (preflight section 5).

The rest of this file is for building the knowledge base itself.

## House rules (apply to every file)
- Never use em dashes.
- Plain language. Decision rules and real numbers over essays.
- Cite a source for every factual claim. Mark opinion as opinion.
- Reuse before writing: link to the existing website-strategy, crafting-voice-identity, copywriting and sales-funnels skills instead of duplicating them.
- Build on the shared foundation contract in `kb/FOUNDATIONS.md`: every default, example, token name and number must match it (a skill may teach when to deviate).

## Quality bar
- The standard is "Michael Jordan level": the best work of the best practitioners in the field, beyond what already counts as world class. Picture what Pentagram, the Apple HIG authors, Bringhurst, or the Stripe and Linear design teams would sign off on. Generic, safe or merely competent output fails.
- Fundamentals are a gate, checked first. Correctness, contrast and accessibility, hierarchy, spacing and consistency, and clarity must be perfect before any advanced or creative work earns credit. One fundamentals miss fails a review, however sophisticated the rest is.
- Above the gate, every skill must carry the non-obvious expert moves: the things a top practitioner knows that a strong generalist does not. Test: would the best person in this field learn something, or nod at every line? Nodding at every line is not enough.
- Every skill leads with its fundamentals as non-negotiable rules, then layers the expert material on top.

## Structure
Three layers, all in `skills/`:
1. **Foundations** (`design-foundations`): tokens, the fundamentals gate and accessibility, always loaded first. Mirrors `kb/FOUNDATIONS.md`, which stays the source of truth.
2. **Job playbooks** (`design-playbook-landing`, `-dashboard`, `-mobile`, `-brand`): the skills that trigger. Each names the references to load in order, what done looks like, and the exemplars it is judged against.
3. **Domain references** (`design-strategy`, `design-color`, `-typography`, `-layout`, `-graphic`, `-ux`, `-motion`, `-copy`, `-frontend`, `-search`, `-data`): depth loaded on demand. design-strategy is the exception that loads on every job, second, at the depth the brief needs. Their descriptions say "Domain reference loaded by design-director or a design playbook"; they are not broad triggers.

`design-director` is the spine: foundations, then the strategy brief (design-strategy, at the depth the brief needs), then the playbook, then references, then the self-critique loop (render, lint, compare to exemplars, max 3 rounds). Exemplar teardowns (`kb/teardowns/`) are a standing research stream. Data and backend lives in `design-data`, loaded when a screen is drawn over real data or the job includes the schema, API or access rules; its design angle is the contract between data and screens (`references/07-data-shapes-the-ui.md`).

## Pipeline
editor-in-chief > researcher > domain-specialist > skill-architect > critic > tester > librarian.
Work moves through `kb/` folders in that order: briefs, research, drafts, reviews, tests. Finished skills land in `skills/<name>/`. Plan per layer: foundations, then playbooks, then references.

Paths: briefs, research and drafts use the domain slug (`kb/briefs/color/`); reviews and tests use the skill name (`kb/reviews/design-color.md`). Subtopic files share one name across stages (`01-fundamentals.md` in briefs, research and drafts).

## Studio kit
`studio/` is the starting material for client website builds: `site-blueprint.md` (default sitemap, sections per page, copy each section needs) and `library/` (every locked section from the first build, without the brand, on shared tokens and a neutral theme). Public: no client names, facts, copy, photos or themes here; those live in the private clients repository.

## Status
Each domain keeps its status in `kb/status/<domain>.md`; `kb/TOPIC_MAP.md` is the librarian's rollup of those files. Index of shipped skills lives in `kb/INDEX.md`.
