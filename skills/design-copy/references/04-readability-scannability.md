# Readability and scannability

## Principles
1. **People scan first and read second, if at all.** 79% scanned in NN/g's 1997 study; users read about 20% (at most 28%) of the words on an average page (NN/g 2008).
2. **Each added word costs attention.** Only about 18% of added text gets read (NN/g 2008). Cutting is the highest-return edit.
3. **Plain language is for everyone.** Experts prefer it too and read it faster (NN/g 2017). In a legal-language study 80% preferred clear English (GOV.UK).
4. **The first two words decide.** Scanners see about 2 words of each heading, link or list item (NN/g).

## Fundamentals (gate)
- **Front-load** every heading, link, list item, button and notification with the information-carrying words.
- **Sentences:** split any over 25 words (GOV.UK); aim for 15 to 20 on average (NN/g 2017). **Paragraphs:** one idea, at most 5 sentences, usually 1 to 3 on the web.
- **Plain words:** buy not purchase, help not assist, about not approximately, use not utilize (GOV.UK). Explain a specialist term the first time it appears.
- **Active voice** by default. Passive only when the actor is unknown or irrelevant ("Your card was declined" may be kinder than naming the bank).
- **Headings say something.** Statement or question, not a label: "How refunds work" beats "Refunds"; "Refunds take 5 to 10 days" beats both when that is the answer.
- **Except in app chrome.** Screen titles, nav items, tabs and settings groups are short nouns that name the place ("Invoices", "Billing"), because they are wayfinding, read hundreds of times. Statement headings belong to marketing, help and content pages (opinion consistent with Microsoft and GOV.UK practice).
- **Numerals** for numbers, including 2 to 9 (GOV.UK). Write out a number that starts a sentence, or rewrite.
- **No all caps** for more than a short label; no italics for long text; underline only links (common style guide consensus; GOV.UK and Microsoft).

## Decision rules

### Target reading grade
| Audience | Target (Flesch-Kincaid grade) | Source |
|---|---|---|
| Consumer marketing, landing pages | 5 to 7 | Unbounce 2024: 11.1% conversion at grade 5 to 7 vs 7.1% at 8 to 9 vs 5.3% professional (correlation) |
| General public, public services | 6 to 8 or lower; GOV.UK targets plain English for all | NN/g 2017; GOV.UK |
| Specialists (developers, clinicians, finance) | 10 to 12 ceiling, plain structure still required | NN/g 2017 |
| Legal, terms | Same plain rules; add a plain summary at top | WCAG 3.1.5 (AAA): provide a simpler version above lower secondary level |
Readability scores are a smoke alarm, not a goal: a grade 4 page full of vague words still fails. Fix the hardest words first: difficult words were the factor most linked to lower conversion in Unbounce's data.

### Page shape
- **Inverted pyramid:** conclusion first, then supporting detail, then background.
- **Headings every 2 to 4 short paragraphs** on long pages (opinion), written so the headings alone tell the story.
- **Lists** for 3 or more parallel items or steps. Numbered only when order matters. Each item starts the same way (all verbs, or all nouns).
- **Tables** when comparing 2 or more things on 2 or more attributes.
- **Bold** for the 1 to 2 phrases a scanner must not miss per section, never whole sentences.
- **Summaries** at the top of anything over about 500 words.
- **Measure:** 45 to 75 characters, 66 ideal (shared foundation contract). Copy that needs a wider measure needs restructuring, not a wider column.

### Length by context
- Page reading data: half of a page's text is read only when the page has 111 words or fewer (NN/g 2008). So: put the must-read sentence in the first 111 words.
- A longer page is fine when the reader is deciding something expensive and scrolling by choice. Length is not the enemy; unscannable length is.

### FAQ and help
- Question in the user's words, as they would type it into search (GOV.UK: use the words users search for).
- Answer starts with the answer: "Yes. You can cancel anytime from Settings, Billing." then detail.
- Group by task, not by department.

### Abbreviations and terms
- Spell out on first use unless the abbreviation is better known than the full form (PDF, URL).
- No Latin abbreviations in UI for broad audiences (e.g., i.e., etc.): "for example", "that is" (GOV.UK style; opinion for brands).

## Do and don't
| Don't | Do |
|---|---|
| "In order to facilitate the processing of your refund request, please ensure that..." | "To get your refund, send us..." |
| Heading "Overview" | "What this plan includes" |
| "Click here to read our pricing information" | "See pricing" |
| A 9 line paragraph | 3 short paragraphs or a list |
| A label beside a figure that restates itself: "6 weeks, start to launch" | "6 weeks to launch". A label or caption next to a number or a picture is the shortest phrase that keeps the fact. Before hand-over, scan every figure label, caption and list line for words the picture, the label above it or the line before it already says, and cut only where no fact is lost (owner correction on the Flagship sales page, 2026-12-13: "that brevity of it makes it more clear"; opinion, one project) |
| The reader's effort on a done-for-you offer as a large total: "6 to 10 hours of your time" | The smallest unit that is still true ("1 hour or so a week from you"), or what the reader does ("you approve each page"). A total reads as a cost even when it is small for the job. Never round it to "no time" when a call or approvals are needed (owner correction, same page and date: "it seems like too much... almost effortless"; opinion, one project) |
| A summary figure kept under a table after the rows were rewritten to say the same thing: "6 weeks to launch" and "1 hour or so a week from you" under a schedule whose last row is Week 6 and whose Your part column ends "Your evenings stay yours." | Cut it. When rows are retitled, re-read every total, caption and summary line around them; a figure that repeats the rows is bloat, and a number for the reader's time weighs more than a promise of ease. Close the table with the rule the summary used to carry. The owner asked "is that really needed here or is it bloating?" and cut both (owner pick, 2026-12-14). Opinion, one project. |
| The same lead-in sentence over each of three parallel lists, set as a bold line ("Here's what that does for you:" three times, about 500px apart, so two are on a phone screen at once) | Keep the job and the owner's words; change the line's role. Set it in the page's one label style and group it with its list, closer to the list than to the line above. A bold sentence repeated word for word reads as copy and paste; the same words as a label read as structure. Do not rewrite the line to make it shorter unless asked: Claude swapped it for "For you" and the owner put his wording back (owner corrections on the Flagship sales page, 2026-12-13: "Isn't that redundant? Or do we kind of need it?", "we can try it with a different typography style", then "don't use for you. Use the previous wording, but just with that eyebrow font"; opinion, one project). Measure how far apart the repeats sit before judging: closer than one screen height and the reader sees them together. Check the label stays on one line at the narrowest phone (it did at 360px) |
| Parallel headings that voice a buyer's questions in mixed forms: "Is this for someone like me?", "Is their work any good?", "Why them and not the other two?" | One voice and the plainest form of each question: "Is this for someone like me?", "Can I trust them?", "What makes them different?". Then reread the body under each heading for words that leaned on the old one ("the other two") (owner correction, same page and date; opinion, one project) |
| A sub line that introduces the list while the thing directly under it is a picture of something else: heading, then "So it's run like one: a fixed schedule, your sign-off at every stage, and a clean handover.", then a picture of choosing between three designs, then the schedule | Each line hands off to the thing directly beneath it. Read the section top to bottom at phone width (where a picture that sits beside a list on a wide screen falls between the sub line and the list) and name what follows each line. When a picture comes first, the sub line leads into the picture, and the list's own promise moves down to sit over the list, or one line names both in the order they appear. Recheck this whenever a picture gains weight (new motion, a bigger size): a line that was fine over a quiet picture stops working over one that draws the eye (owner correction on the Flagship sales page, 2026-12-14, the same morning the picture became a slow turntable: "the heading, then the subheading, then that visual, and then the list starts... there's no real segue into it"). Three rewritten sub lines were built in answer (an argument that finished the heading, a role, a timeline) and the owner rejected all three the same hour: "No. Because this section, it's a how it works section... I just really love the heading... Maybe we just need a second heading underneath the visual. And break it up into two sections almost. So we're not trying to do everything in like one little thing" (owner correction, 2026-12-14). The rule from it: when a section holds two things (a picture that makes a point, and a process list), do not write one line that serves both, and do not rewrite the line so the section changes its job; give each thing its own heading. Built in answer and shipped the same morning: part one is the section heading and the picture with no sub line; under the picture a second heading, one type step under the first, starts the process; on wide screens the heading sits beside the picture and the list runs the full width under the second heading. Two wordings of the second heading were offered, both made only from the old sub line's words: A "So it's run like one of your jobs." (carries the first heading's idea on) and B "Here's how the six weeks go." (a plain label for the list). The owner chose A in one word (2026-12-14). What that shows, one pick on one project: a second heading that continues the first heading's thought kept the section reading as one argument in two beats, where a plain label would have started a new topic. He had not yet commented on the wide screen layout when this was written. Opinion, one project. After the split, reread what still sits between the picture and the second heading. On that page a stack of three small lines stayed under the picture (a result tag, a label and a caption line that the schedule below repeats), and the owner took it out two releases later (owner correction, 2026-12-14: "the visual has this text underneath it... get rid of that text"). A picture that sits between a heading and a second heading carries no caption that the next part says in words; remove only the lines the owner names and say what was left (there, the names that show under each option while the picture turns). Opinion, one project. |
| A step in a process schedule titled by what the seller hands over: "Your research and your look" | The reader's own trade word for that stage, when the section frames the process as one of their jobs: "Design and selections" for a renovator (under "So it's run like one of your jobs."). On the Flagship sales page four different ideas were shown on a sandbox copy with a switch: the decision as a verb ("Pick your look from three designs", Claude's recommendation), the trade word, the worry about paying first ("See your homepage before anything is built"), and the page's promise ("A site that looks like your work"). The owner chose the trade word on the card, then saw it on the real page and said "nah thats still not it" (owner, 2026-12-14). Rule from it: a pick from a list is a maybe until the owner sees it in place; ship it, then expect a second round, and do not write one pick down as their taste. Keep offering one option in the trade's vocabulary when a section borrows the reader's own process, but do not rank it above the others on the strength of one pick. Name what the new title drops (there, the research moved to the line under it). Asked what the row should say first, the owner answered "as an action or thing they get": a schedule step is titled by what the reader does or receives that week ("Get three custom homepage designs"), never by a stage name or the seller's method. Then a third rule from the next round: "Get three custom homepage designs" and "Choose from three homepage designs" were "too focused on the feature and not enough on the benefit" (owner, 2026-12-14). A count of deliverables is a feature; title the step by what the reader gains from it. He chose "Choose how homeowners see you" (Claude's recommendation: it carried on from the section's heading, "Your website is the first job a homeowner sees you do."), over "Lock in your new look", "Choose the look your best clients expect" and "Choose a look as good as your work" (owner pick, 2026-12-14). A benefit that echoes the heading above it beat benefits that stood alone. For the next step (the build weeks, where the reader only approves pages), he chose "Watch your new site come together" (ease) over Claude's "Give homeowners a reason to call" (the outcome), "Put your best work in front of homeowners" (pride) and "Get the final say on every page" (control). On a step where the seller does the work, the reader's gain is that it costs them nothing; title that before the result the work is for (owner pick, 2026-12-14). When two rounds of picks miss, ask what the line must do before writing a third. Opinion, one project. |
| "Approximately five to seven business days" | "5 to 7 working days" |

## Worked example: pricing FAQ rewrite
Before: "Can I change plans? Our flexible pricing structure is designed to accommodate the evolving needs of your organization. Should you wish to upgrade or downgrade your subscription, this can be facilitated through the account management interface, with changes typically taking effect at the commencement of the next billing cycle." (49 words, Flesch-Kincaid about grade 12 with a heuristic syllable count; the answer never actually says yes)
After: "Can I change plans? Yes, anytime. Go to Settings, then Billing. Upgrades start right away. Downgrades start on your next billing date." (22 words, about grade 3.) The answer is in the first word.

## Hand-offs
- design-typography: measure, line height, size; the shared contract sets 1.5 body line-height and 66 character ideal.
- design-search: headings and titles that match search language serve both readers and search engines.
- design-layout: whitespace and grouping make scannability visible.
