# Site blueprint: default sitemap and sections per page

The starting point for every client site. Built Dec. 1, 2026 from what the first full build (a renovation contractor, 14 pages planned, 11 shipped) ended up with after every page was locked, not from the first plan. Each client amends it at setup; nothing here is fixed.

Who it fits: a local business that sells a considered service and wins work through a consultation or booking (renovation and trades, clinics, studios, professional services). This is our assumption from one project. Change it the first time a client doesn't fit.

## How to use it

1. **Day one, agree the page list** with the client from the sitemap below. Cross out pages they don't need, now, not at the end. (The first build dropped three pages on the last day.)
2. **Agree each page's section list** from the tables below before any design. Say what you added or removed and why.
3. **Find the brand before the sections.** Brand discovery (`brand-discovery.md`) locks type, colour, spacing, shape, motion and buttons first; section options rounds work inside it.
4. **Give the copywriter the section list as the brief.** Each row's "Copy needed" column is what they write. No options round starts on a section until its copy is in.
5. **Mark each section** as Reused (already locked on another page of this client's site: swap copy and photos, show once) or New (full routine: phone options, then desktop and tablet, then lock). Section designs never carry over from another client; only the section types and order do.

## The sitemap

| # | Page | Code | Template for | Keep it when | First build |
|---|---|---|---|---|---|
| 01 | Home | HM | one page | always | locked |
| 02 | About | AB | one page | always | locked |
| 03 | Service | SV | every service, and every service in every area | always; area pages only when local search matters | 9 services, 107 area pages |
| 04 | How it works | PR | one page | the process is a reason to buy (fixed price, design first, warranty) | locked |
| 05 | Our work | WK | portfolio index with filters | the client has 10 or more finished projects with photos | built, not locked |
| 06 | Project | PJ | every project | with Our work | locked |
| 10 | Thank you | TY | after the booking form | always | locked |
| 10b | Guide thank you | GT | after the free guide download | there is a free guide | locked |
| 11 | Blog list | BL | the index and every topic page | the client already has posts, or will publish monthly | in progress |
| 12 | Blog post | BP | every article | with Blog list | in progress |
| 13 | 404 | NF | one page | always | locked |
| 14 | Privacy policy | PP | one page | always (use the client's existing text unless legal sends new) | locked |

**Left out on purpose:**
- **Contact page.** The booking block closes every sales page, and the phone number sits in the nav and footer. A Contact page only repeats them. Add it back if the client has a showroom or office that people visit.
- **Guides index and guide pages.** One free guide, delivered as a download, did the job.

Page numbers follow the Figma file. Keep the gaps (07 to 09) so a page added later has a slot.

## Rules on every page

- **One main button per view.** It always says the same thing ("Book a consultation" or the client's version), with the reviews row beside it.
- **Every sales page ends the same way:** Booking block, then the free guide as the soft second ask, then the footer. (Home and Service put the guide after Booking; Our work puts it before. Pick one per client and keep it.)
- **The hero is the same component on every page.** Pages without a film use it without the film, so type and spacing never change between pages.
- **The nav turns into the pill** when the top of the page's third section comes into view.
- **Reused sections keep their layout.** Change only the copy and photos, unless the content doesn't fit.
- **Order follows the visitor's questions**, top to bottom: Is this for me? Can I trust them? Do they get my worry? Why would it go differently here? Show me. Was that a fluke? Do they do my kind of job? What about...? What happens if I click?

## Sections per page

The Library column names the section folder in `studio/library/sections/`. Reused means it comes from Home or another locked page. New means it was designed for that page.

### 01 Home

| # | Section | Library | Answers | Copy needed |
|---|---|---|---|---|
| 01 | Hero with film | `hero` | Is this for me? | eyebrow, heading with accent phrase, one-line intro, button label |
| 02 | Trust strip | `logo-ticker` | Can I trust them? | none (logos) |
| 03 | Client stories | `client-stories` | Was that a fluke? | per client: name, project, two quotes |
| 04 | How it works, short | `stacking-steps` | Why would it go differently? | heading, three steps (title, line), terms, three reviews |
| 05 | Before and after | `before-after` | Show me | tab names, photo pairs |
| 05b | Service areas | `area-ticker` | Do you work near me? | label, area list |
| 06 | Team | `team` | Who will I deal with? | heading, per person: name, role, one client line |
| 07 | Projects or services | `project-links` | Do you do my kind of job? | heading, per item: title, one line |
| 08 | FAQ | `faq` | What about...? | topics, 6 to 12 questions and answers |
| 10 | Booking | `booking` | What happens if I click? | heading, subhead, three steps, one review, form labels |
| 09 | Free guide | `free-guide` | Not ready yet? | title, four points |

Home is where the brand's personality and motifs are found, and where most sections are designed first. Other pages then reuse Home's locked sections.

### 02 About

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Hero (film optional) | `hero` | eyebrow, heading, intro |
| 02 | Trust strip | `logo-ticker` | none |
| 03 | Our story | `story-chapters` | three or four short chapters with a photo each |
| 04 | What we do differently | `concern-answer` | three to five concerns, each with the answer |
| 05 | Team | `team` | heading, people |
| 06 | Client stories | `client-stories` | heading |
| 07 | Endorsement or credential | `endorsement` | what was checked, the endorser's quote |
| 08 | Booking | `booking` | heading, subhead |

### 03 Service (one template for every service)

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Hero | `hero` | service name as eyebrow, heading, intro |
| 02 | Trust strip | `logo-ticker` | none |
| 03 | What's included | `included-list` | heading, 6 to 10 items |
| 04 | Cost and timeline | `range-table` | price ranges, timeline ranges, what moves them (client confirms every number) |
| 05 | How the price works | `stacking-steps` | as Home, service wording |
| 06 | Proof photos | before-after, or project-gallery when pairs are short | photo pairs or 6 to 12 photos |
| 07 | Proof words | client-stories, or review-cards when there are no films | four reviews for this service |
| 08 | FAQ | `faq` | service questions |
| 09 | More services | `project-links` | none (the other services) |
| 10 | Free guide | `free-guide` | none |
| 11 | Service areas | `area-ticker` | label |
| 12 | Booking | `booking` | heading with the service named |
| 13 | Team | `team` | heading |

**Area pages** use the service template with four swaps: the area in the hero and booking heading, an area photo, local projects and reviews first, and an area paragraph. One page per area per service, only for areas the client actually serves. Agree the area list at setup (the first build: about 12 areas, not 300 pages).

### 04 How it works

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Hero with step card | `step-card-hero` | heading, lead, three step clips |
| 02 | Path strip | `path-strip` | the stops, start to finish |
| 03 | Before you start | `step-section` | what happens before the first paid step |
| 04 to 07 | One section per step | `step-section` | per step: name, heading, intro, 3 to 5 rows, fee line |
| 06 | Price terms | `terms-block` | terms, one review |
| 08 | After the job | `photo-promise` | warranty or aftercare promise |
| 09 | Reviews | `named-review` | one lead review, two short ones |
| 10 | FAQ | `faq` | process questions |
| 11 | Free guide | `free-guide` | none |
| 12 | Booking | `booking` | heading |

### 05 Our work

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Hero, no film | `hero-plain` | eyebrow, heading, lead |
| 02 | Filterable grid | `project-grid` | filter names, card name pattern |
| 03 | Free guide | `free-guide` | none |
| 04 | Booking | `booking` | none |

### 06 Project

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Hero | `hero` | project type and area, one line |
| 02 | Pictures | `project-gallery` | photos, captions |
| 03 | Bridge to the process | `numbered-steps` | one heading, three steps |
| 04 | Reviews | `review-cards` | this client's review first |
| 05 | Booking | `booking` | none |
| 06 | More projects | `project-links` | none |

### 10 Thank you (after booking)

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Confirmation | `confirmation-hero` | heading with first name, lead |
| 02 | Next steps | `numbered-steps` | three steps with times, call line |
| 03 | Who calls you | `person-words` | name, role, their words, one review |
| 04 | Getting ready | `list-card` | three things to have ready |
| 05 | Proof | `review-cards` | three reviews |
| 06 | Free guide, download | free-guide (download variant) | none |

### 10b Guide thank you

| # | Section | Library | Copy needed |
|---|---|---|---|
| 01 | Download | confirmation-hero (download variant, not in the library yet) | heading, button label |
| 02 | Trust strip | `logo-ticker` | none |
| 03 | Client stories | `client-stories` | heading |

### 11 Blog list and 12 Blog post

| Page | Sections |
|---|---|
| Blog list | Hero with search (no photo, no button); topic pills, count line, article cards, numbered pages; Free guide |
| Blog post | Article top (topic, title, read time, date, photo); article body at 52ch with in-body styles; Free guide; Keep reading (three cards) |

Restyle the client's existing blog. Add no new fields, posts or categories, and keep every address.

### 13 404 and 14 Privacy policy

| Page | Sections |
|---|---|
| 404 | Message (404 pill, heading, lead with the phone number, main button, popular pages); Project links |
| Privacy | Title (date eyebrow, heading, lead, no button); Policy (contents list, long text at 52ch) |

## Setup checklist (day one)

- [ ] Page list agreed, with the area list and service list if there are Service pages
- [ ] Section list agreed per page
- [ ] Copywriter briefed with the section lists ("Copy needed" columns)
- [ ] Photo index of the client's real photos
- [ ] Brand discovery done (`brand-discovery.md`): one direction picked, owner signed off, theme and Foundations filled, before HM-01
- [ ] Free guide: exists, or to be written
- [ ] Review source and rating checked (date it)
- [ ] Endorsements, memberships and awards the client can prove

## Where this came from

The first client build's locked pages, section by section. The sections themselves are in `studio/library/`.
