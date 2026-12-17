# Studio kit

The reusable layer for client website builds: what every new site starts from, so a build reuses the last one's decisions instead of making them again. The design skills in `skills/` teach how to design. This folder is the starting material a build is made from.

Public on purpose. Nothing here names a client or holds a client's facts, copy, photos or theme. Each client's build lives in the private clients repository, one folder per client.

| File | What it is | When to use it |
|---|---|---|
| `site-blueprint.md` | The default sitemap, the rules every page follows, the sections for each page with the copy each section needs, and the day-one checklist | Day one of a build: agree the page list and section lists with the client, then brief the copywriter from it |
| `library/` | Every section from the first full build, without the brand: HTML, CSS, JS, placeholder copy and photos, on shared tokens and a neutral theme | Building any page. A section that exists here skips the options round |

## How a build uses it

1. **Day one:** copy the blueprint into the client's folder and cross out what this client doesn't need. Agree the page list and each page's sections before any design.
2. **Copy:** the copywriter writes to the section lists, one Markdown slot file per page, with each slot named after its section code ("HM-03 Heading: ..."). Design reads the copy and never rewrites it.
3. **Theme:** copy `library/themes/neutral.css` into the client's folder and change the values. The role names stay. Home is where the brand's personality is found, so its hero, stories and steps still get a full options round.
4. **Section codes stay in page order.** A page's sections are numbered top to bottom (XX-01, XX-02, ...), with no letters and no gaps. When a section is added, removed or moved, renumber the whole page right away, everywhere the code appears: Figma layer names, HTML ids, CSS and JS selectors, copy slots and notes. Codes that drift (HM-04b, HM-10 above HM-09) were left in place at the first build's handoff because renaming late was too risky; renumbering at each change costs minutes.
5. **Pages:** build each page from library sections. Reused sections keep their layout and change only copy, photos and the theme. New sections go through the full routine (phone options, then desktop and tablet, then lock), and once locked they come back here without the brand.

## Rules for the library

- **Layout is the default, the brand is not.** A section's layout at 390, 768 and 1440 is the decision. Colour, type, radius and shadow come from tokens.
- **Sections read roles, never primitives.** `--color-feature`, not a hex value or a hue ramp (kb/FOUNDATIONS.md, token schema). A theme sets the roles.
- **Placeholder copy says what goes there**, with the same word count as the locked original, so a section looks right before the real copy arrives.
- **No client facts.** Before committing, search for the client's name, people, places and phone number. The lift that brought the first build in did this, and so must every later one.
