# Studio kit

The reusable layer for client website builds: what every new site starts from, so a build reuses the last one's decisions instead of making them again. The design skills in `skills/` teach how to design. This folder is the starting material a build is made from.

Public on purpose. Nothing here names a client or holds a client's facts, copy, photos or theme. Each client's build lives in the private clients repository, one folder per client.

| File | What it is | When to use it |
|---|---|---|
| `site-blueprint.md` | The default sitemap, the rules every page follows, the sections for each page with the copy each section needs, and the day-one checklist | Day one of a build: agree the page list and section lists with the client, then brief the copywriter from it |
| `../tools/grab-site.mjs` | Reads a client's current site: screenshots of every page on desktop and phone, every photo at full size, logos, contact sheets, a photo list with flags for stock or borrowed photos | Day one, right after the client is confirmed. Run `node tools/grab-site.mjs <site> --out <client's private folder>` (once: `npm ci` in `tools/`). Output never goes in this repo |
| `../tools/photo-index.mjs` | Turns the site grab into a photo index: Claude tags every photo by eye in `site-grab/tags.json` (project, room, stage, quality, services, description, before and after pairs, hero and best picks), the script checks the tags and builds one searchable page with filters and a Pick button, a CSV, and copies named by what they show | Right after the grab. Run `node tools/photo-index.mjs <client's private folder>`; it refuses to build until every photo is tagged |
| `brand-discovery.md` | The stage that finds the client's brand: 6 to 8 directions as real screens with their own Foundations sheets, shortlist 3, pick 1, owner signs off, lock | After kickoff, before any section is designed |
| `library/` | Every section from the first full build, without the brand: HTML, CSS, JS, placeholder copy and photos, on shared tokens and a neutral theme | A reference for layout and behaviour. Section designs are not reused between clients (see below) |

## How a build uses it

1. **Day one:** copy the blueprint into the client's folder and cross out what this client doesn't need. Agree the page list and each page's sections before any design.
2. **Copy:** the copywriter writes to the section lists, one Markdown slot file per page, with each slot named after its section code ("HM-03 Heading: ..."). Design reads the copy and never rewrites it.
3. **Brand, then theme:** the brand is found in brand discovery (`brand-discovery.md`), before any section: directions as real screens, Davon picks, the owner signs off, and the winner's values fill the client's copy of `library/themes/template.css` and Figma Foundations. The role names stay. Home's rounds then design sections inside that system and find Home's motifs; they don't invent the theme.
4. **Section codes stay in page order.** A page's sections are numbered top to bottom (XX-01, XX-02, ...), with no letters and no gaps. When a section is added, removed or moved, renumber the whole page right away, everywhere the code appears: Figma layer names, HTML ids, CSS and JS selectors, copy slots and notes. Codes that drift (HM-04b, HM-10 above HM-09) were left in place at the first build's handoff because renaming late was too risky; renumbering at each change costs minutes.
5. **Pages:** section types and their order carry over between clients; section designs do not (Davon, Dec. 4, 2026). Every section is designed for the client through the full routine (phone options, then desktop and tablet, then lock). Inside one client's site, a section locked on one page is reused on the others with its layout kept and only copy and photos changed.
6. **Kickoff:** the `new-client-site` account skill runs day one from this kit.

## Rules for the library

- **Layout is the default, the brand is not.** A section's layout at 390, 768 and 1440 is the decision. Colour, type, radius and shadow come from tokens.
- **Sections read roles, never primitives.** `--color-feature`, not a hex value or a hue ramp (kb/FOUNDATIONS.md, token schema). A theme sets the roles.
- **Placeholder copy says what goes there**, with the same word count as the locked original, so a section looks right before the real copy arrives.
- **No client facts.** Before committing, search for the client's name, people, places and phone number. The lift that brought the first build in did this, and so must every later one.
