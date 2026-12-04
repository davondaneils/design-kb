/* Measured from live sites, Dec. 4, 2026 (see RESEARCH.md). Built by a scratch script; edit by hand if needed. */
window.BTN_CATALOGUE = {
"lede": "64 main buttons from 47 live sites, plus 20 from 19 client sites designed by DesignJoy and basement.studio (filter by either), measured in Chromium at 1440 px on Dec. 4, 2026: computed radius, fill, border, shadow, type and icon, at rest and on hover. Seven component-gallery patterns close the list. The tallies count the first group only.",
"presets": [
{
"name": "Ink pill",
"url": "https://www.notion.com/",
"why": "Pill, the text colour as the fill, no edge, no shadow. The quietest main button that still reads first.",
"layers": {
"shape": "pill",
"fill": "ink",
"stroke": "none",
"depth": "flat",
"type": "semibold",
"icon": "none",
"hover": "state",
"press": "scale"
},
"label": "Get a quote",
"dark": false,
"from": "Notion"
},
{
"name": "Bevelled key",
"url": "https://www.designjoy.co/",
"why": "Measured: a #444 to black gradient, white inset highlights top and left, 1 px contact shadow. A physical key in 8 px corners.",
"layers": {
"shape": "soft",
"fill": "tone",
"stroke": "bevel",
"depth": "soft",
"type": "medium",
"size": "compact",
"icon": "none",
"hover": "state",
"press": "sink"
},
"label": "See pricing",
"dark": false,
"from": "DesignJoy"
},
{
"name": "Ring with a gap",
"url": "https://ramp.com/",
"why": "A flat button inside a second ring with page colour between. Two edges, no shadow.",
"layers": {
"shape": "soft",
"fill": "solid",
"stroke": "double",
"depth": "flat",
"type": "medium",
"icon": "none",
"hover": "state",
"press": "scale"
},
"label": "Get started for free",
"dark": false,
"from": "Ramp"
},
{
"name": "Arrow in a chip",
"url": "https://gocanopy.tech/",
"why": "The arrow sits in its own circle, inset by the same gap all round, and nudges on hover.",
"layers": {
"shape": "pill",
"fill": "solid",
"stroke": "none",
"depth": "flat",
"type": "medium",
"icon": "chip",
"hover": "nudge",
"press": "scale"
},
"label": "Book a demo",
"dark": false,
"from": "Canopy"
},
{
"name": "Tactile key",
"url": "https://tactileui.dev/",
"why": "Measured: radial light from the top, a 1 px inner highlight, a 3 px solid ledge and two soft shadows. Presses down onto the ledge.",
"layers": {
"shape": "soft",
"fill": "radial",
"stroke": "inner",
"depth": "ledge",
"type": "bold",
"icon": "lead",
"hover": "state",
"press": "ledge"
},
"label": "Call us",
"dark": false,
"from": "Tactile UI"
},
{
"name": "Split price",
"url": "https://glossar.app/",
"why": "The label on the left, the arrow in its own segment behind a thin rule. Good for \"Book\" plus a price or a phone number.",
"layers": {
"shape": "round",
"fill": "solid",
"stroke": "none",
"depth": "flat",
"type": "medium",
"size": "large",
"icon": "split",
"hover": "nudge",
"press": "scale"
},
"label": "Book a visit",
"dark": false,
"from": "Glossar"
},
{
"name": "Outline that fills",
"url": "https://www.lanternhq.com/",
"why": "A line button whose fill rises on hover; the label flips to the page colour.",
"layers": {
"shape": "soft",
"fill": "ghost",
"stroke": "line",
"depth": "flat",
"type": "medium",
"icon": "none",
"hover": "wipe",
"press": "scale"
},
"label": "Book a demo",
"dark": false,
"from": "Lantern"
},
{
"name": "Caps on a dark photo",
"url": "https://therooftiger.com/",
"why": "A contractor site: sharp corners, a 2 px line and caps over a photo. The line carries the edge, so it works on any picture.",
"layers": {
"shape": "sharp",
"fill": "ghost",
"stroke": "line",
"depth": "flat",
"type": "caps",
"size": "large",
"icon": "none",
"hover": "wipe",
"press": "scale"
},
"label": "Get my instant quote",
"dark": true,
"from": "The Roof Tiger (roofing)"
},
{
"name": "Caps, cut corners",
"url": "https://terrafirma.inc/",
"why": "Measured: IBM Plex Mono caps, 12 px, square box; its second button cuts the corners. Reads like a drawing label.",
"layers": {
"shape": "cut",
"fill": "ink",
"stroke": "none",
"depth": "flat",
"type": "caps",
"size": "large",
"icon": "none",
"hover": "state",
"press": "sink"
},
"label": "Build with us",
"dark": false,
"from": "Terrafirma"
},
{
"name": "Lit glass",
"url": "https://resend.com/",
"why": "Measured: a 5 to 10% white gradient on black, a 2 px 5% white rim and soft shadows. Made for dark pages.",
"layers": {
"shape": "round",
"fill": "glass",
"stroke": "gradient",
"depth": "soft",
"type": "semibold",
"icon": "none",
"hover": "state",
"press": "scale"
},
"label": "Get started",
"dark": true,
"from": "Resend"
},
{
"name": "Frosted pill",
"url": "https://www.decimals.co/",
"why": "Measured: 55% paper colour, a white top highlight inset, two soft shadows. Sits on a texture without hiding it.",
"layers": {
"shape": "pill",
"fill": "tint",
"stroke": "hair",
"depth": "soft",
"type": "medium",
"icon": "none",
"hover": "state",
"press": "scale"
},
"label": "How it works",
"dark": false,
"from": "Decimals"
},
{
"name": "Stacked layers",
"url": "https://www.beehiiv.com/",
"why": "Measured: 6 px corners, a 1 px line in its own colour, no shadow at rest. On hover it grows 2% and two offset layers in other hues slide out behind it, like a stack of cards.",
"layers": {
"shape": "soft",
"fill": "solid",
"stroke": "edge",
"depth": "flat",
"type": "medium",
"icon": "none",
"hover": "stack",
"press": "ledge"
},
"label": "Start a newsletter",
"dark": false,
"from": "beehiiv (DesignJoy client)"
},
{
"name": "Grey block shadow",
"url": "https://www.figma.com/proto/wbWTRa1jCey4uhInRAmH1r/Latest-Projects?page-id=0%3A1&type=design&node-id=906-2343&viewport=450%2C721%2C0.13&scaling=min-zoom&mode=design",
"why": "From Brett's own portfolio: an ink pill with a soft grey block offset behind it, no blur. The playful cousin of the hard shadow, quiet enough for a service business.",
"layers": {
"shape": "pill",
"fill": "ink",
"stroke": "none",
"depth": "block",
"type": "medium",
"icon": "arrow",
"hover": "nudge",
"press": "ledge"
},
"label": "Request a demo",
"dark": false,
"from": "DesignJoy sample work (Rodeo, beehiiv)"
},
{
"name": "Dither on hover",
"url": "https://e2b.dev/",
"why": "Measured: square, Commit Mono caps, flat red. On hover a fine dither texture appears over the fill; nothing moves.",
"layers": {
"shape": "square",
"fill": "solid",
"stroke": "none",
"depth": "flat",
"type": "monocaps",
"icon": "none",
"hover": "dither",
"press": "state"
},
"label": "Start building",
"dark": false,
"from": "E2B (basement.studio client)"
},
{
"name": "Mono caps, lit",
"url": "https://www.speakeasy.com/",
"why": "Measured: 8 px corners, a #2a2a2e to #1f1f22 gradient, a 2 px light inset at the top, ABC Diatype Mono caps with 1.1 px tracking and a caret.",
"layers": {
"shape": "soft",
"fill": "tone",
"stroke": "bevel",
"depth": "flat",
"type": "monocaps",
"icon": "arrow",
"hover": "nudge",
"press": "sink"
},
"label": "Deploy for free",
"dark": false,
"from": "Speakeasy (basement.studio client)"
},
{
"name": "Pops off its shadow",
"url": "https://www.baseten.co/",
"why": "A square ink button that steps up and left on hover, leaving a hard shadow where it was, and presses back down onto it.",
"layers": {
"shape": "square",
"fill": "ink",
"stroke": "none",
"depth": "flat",
"type": "medium",
"icon": "arrow",
"hover": "pop",
"press": "ledge"
},
"label": "Start building",
"dark": false,
"from": "Baseten (basement.studio client)"
},
{
"name": "Hard shadow",
"url": "https://www.hover.dev/components/buttons",
"why": "A gallery pattern: caps, a 2 px line and a 4 px offset shadow with no blur. Presses flat onto its shadow.",
"layers": {
"shape": "square",
"fill": "ink",
"stroke": "none",
"depth": "hard",
"type": "caps",
"size": "large",
"icon": "arrow",
"hover": "lift",
"press": "ledge"
},
"label": "Get a quote",
"dark": false,
"from": "Hover.dev, Neu Follow"
}
],
"items": [
{
"id": "arc.net-2",
"from": "The Browser Company (Arc, Dia)",
"url": "https://arc.net/",
"text": "Download Dia",
"tags": [
[
"shape",
"round"
],
[
"fill",
"ghost"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"regular 400"
],
[
"icon",
"left"
],
[
"height",
"60 px"
],
[
"hover",
"colour + label colour"
]
]
},
{
"id": "apple.com-3",
"from": "Apple",
"url": "https://www.apple.com/",
"text": "Learn more",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "vercel.com-4",
"from": "Vercel",
"url": "https://vercel.com/",
"text": "Deploy now",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "family.co-7",
"from": "Family",
"url": "https://family.co/",
"text": "Download on iOS",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "designjoy.co-9",
"from": "DesignJoy",
"url": "https://www.designjoy.co/",
"text": "See pricing",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"gradient"
],
[
"stroke",
"1 px line + inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"38 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "refactoringui.com-10",
"from": "Refactoring UI",
"url": "https://www.refactoringui.com/",
"text": "Get two free chapters",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"height",
"42 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "linear.app-11",
"from": "Linear",
"url": "https://linear.app/",
"text": "Sign up",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"1 px line"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"32 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "family.co-13",
"from": "Family",
"url": "https://family.co/",
"text": "Watch the Video",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "stripe.com-14",
"from": "Stripe",
"url": "https://stripe.com/",
"text": "Sign up with Google",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"tint"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"left"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "designjoy.co-15",
"from": "DesignJoy",
"url": "https://www.designjoy.co/",
"text": "Book a call",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"ghost"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"38 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "refactoringui.com-16",
"from": "Refactoring UI",
"url": "https://www.refactoringui.com/",
"text": "Buy now",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"tint"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"height",
"42 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "raycast.com-17",
"from": "Raycast",
"url": "https://www.raycast.com/",
"text": "Download for Mac",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"light neutral"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"36 px"
],
[
"hover",
"colour + shadow"
]
]
},
{
"id": "cal.com-18",
"from": "Cal.com",
"url": "https://cal.com/",
"text": "Sign up with Google",
"tags": [
[
"shape",
"round"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"1 px line + inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"64 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "supabase.com-19",
"from": "Supabase",
"url": "https://supabase.com/",
"text": "Start your project",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"gradient"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"38 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "mercury.com-23",
"from": "Mercury",
"url": "https://mercury.com/",
"text": "Open account",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "stripe.com-25",
"from": "Stripe",
"url": "https://stripe.com/",
"text": "Get started",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "glossier.com-29",
"from": "Glossier",
"url": "https://www.glossier.com/",
"text": "Shop now",
"tags": [
[
"shape",
"square"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "nothing.tech-30",
"from": "Nothing",
"url": "https://nothing.tech/",
"text": "DISCOVER",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"right"
],
[
"height",
"40 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "polestar.com-31",
"from": "Polestar",
"url": "https://www.polestar.com/",
"text": "Shop available cars",
"tags": [
[
"shape",
"square"
],
[
"fill",
"ghost"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "resend.com-37",
"from": "Resend",
"url": "https://resend.com/",
"text": "Get started",
"tags": [
[
"shape",
"round"
],
[
"fill",
"gradient"
],
[
"stroke",
"2 px line"
],
[
"depth",
"shadow"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "notion.com-39",
"from": "Notion",
"url": "https://www.notion.com/",
"text": "Request a demo",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "figma.com-41",
"from": "Figma",
"url": "https://www.figma.com/",
"text": "Get started for free",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"46 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "notion.com-43",
"from": "Notion",
"url": "https://www.notion.com/",
"text": "Get Notion free",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "figma.com-44",
"from": "Figma",
"url": "https://www.figma.com/",
"text": "Contact sales",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"46 px"
],
[
"hover",
"shadow"
]
]
},
{
"id": "webflow.com-45",
"from": "Webflow",
"url": "https://webflow.com/",
"text": "Get started",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"51 px"
],
[
"hover",
"shadow"
]
]
},
{
"id": "scrolltide.co-46",
"from": "Scrolltide",
"url": "https://www.scrolltide.co/",
"text": "FRESH DROPS EVERY FRIDAY →",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"glass"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"height",
"30 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "lanternhq.com-48",
"from": "Lantern",
"url": "https://www.lanternhq.com/",
"text": "Book a demo",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"52 px"
],
[
"hover",
"colour + moves"
]
]
},
{
"id": "lanternhq.com-50",
"from": "Lantern",
"url": "https://www.lanternhq.com/",
"text": "Book a demo",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"ghost"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"46 px"
],
[
"hover",
"colour + label colour"
]
]
},
{
"id": "scrolltide.co-52",
"from": "Scrolltide",
"url": "https://www.scrolltide.co/",
"text": "Go Unlimited →",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "tactileui.dev-53",
"from": "Tactile UI",
"url": "https://tactileui.dev/",
"text": "Get the Founder Pass $99",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"radial"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"ledge"
],
[
"type",
"bold"
],
[
"icon",
"left"
],
[
"height",
"46 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "gocanopy.tech-57",
"from": "Canopy",
"url": "https://gocanopy.tech/",
"text": "Book a Demo",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"right"
],
[
"height",
"44 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "baseten.co-59",
"from": "Baseten",
"url": "https://www.baseten.co/",
"text": "Start building",
"tags": [
[
"shape",
"square"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"36 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "storeyarchitecture.co.uk-61",
"from": "Storey Architecture",
"url": "https://www.storeyarchitecture.co.uk/",
"text": "View Projects",
"tags": [
[
"shape",
"square"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"53 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "simile.com-62",
"from": "Simile",
"url": "https://www.simile.com/",
"text": "Run a simulation",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"38 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "glossar.app-63",
"from": "Glossar",
"url": "https://glossar.app/",
"text": "Buy now $2.99",
"tags": [
[
"shape",
"round"
],
[
"fill",
"brand colour"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"right"
],
[
"height",
"54 px"
],
[
"hover",
"shadow"
]
]
},
{
"id": "terrafirma.inc-64",
"from": "Terrafirma",
"url": "https://terrafirma.inc/",
"text": "BUILD WITH US",
"tags": [
[
"shape",
"square"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"52 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "glossar.app-65",
"from": "Glossar",
"url": "https://glossar.app/",
"text": "Download for iOS $2.99",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"moves + shadow"
]
]
},
{
"id": "ramp.com-68",
"from": "Ramp",
"url": "https://ramp.com/",
"text": "Get started for free",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"double (ring with gap)"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"52 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "baseten.co-70",
"from": "Baseten",
"url": "https://www.baseten.co/",
"text": "Talk to an engineer",
"tags": [
[
"shape",
"square"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"36 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "northeasttomato.com-71",
"from": "Northeast Tomato",
"url": "https://www.northeasttomato.com/",
"text": "GET IN TOUCH GET IN TOUCH",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"moves"
]
]
},
{
"id": "telli.com-74",
"from": "Telli",
"url": "https://www.telli.com/",
"text": "Book a demo",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"36 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "pre-stealth.com-76",
"from": "Pre-stealth",
"url": "https://pre-stealth.com/",
"text": "Coined by (opens in a new tab)",
"tags": [
[
"shape",
"round"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"right"
],
[
"height",
"37 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "telli.com-77",
"from": "Telli",
"url": "https://www.telli.com/",
"text": "Try for free",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"36 px"
],
[
"hover",
"colour + shadow"
]
]
},
{
"id": "audienceful.com-79",
"from": "Audienceful",
"url": "https://www.audienceful.com/",
"text": "Try it for free",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "crafted.is-80",
"from": "Crafted",
"url": "https://www.crafted.is/",
"text": "Start your project",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "therooftiger.com-82",
"from": "The Roof Tiger (roofing)",
"url": "https://therooftiger.com/",
"text": "GET MY INSTANT ROOF QUOTE",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"light neutral"
],
[
"stroke",
"2 px line"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"height",
"38 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "capstoneroofing.biz-83",
"from": "Capstone Roofing",
"url": "https://capstoneroofing.biz/",
"text": "Get Your Free Inspection",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "terrafirma.inc-84",
"from": "Terrafirma",
"url": "https://terrafirma.inc/",
"text": "CAREERS PAGE",
"tags": [
[
"shape",
"square"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"52 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "therooftiger.com-85",
"from": "The Roof Tiger (roofing)",
"url": "https://therooftiger.com/",
"text": "GET MY INSTANT ROOF QUOTE",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"ghost"
],
[
"stroke",
"2 px line"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"height",
"38 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "trustly.com-88",
"from": "Trustly",
"url": "https://www.trustly.com/",
"text": "Get started",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"57 px"
],
[
"hover",
"moves"
]
]
},
{
"id": "phantom.com-92",
"from": "Phantom",
"url": "https://phantom.com/",
"text": "Download Phantom",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"left"
],
[
"height",
"89 px"
],
[
"hover",
"colour + moves"
]
]
},
{
"id": "warp.dev-94",
"from": "Warp",
"url": "https://www.warp.dev/",
"text": "Book a demo",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"light neutral"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"mono"
],
[
"icon",
"none"
],
[
"height",
"32 px"
],
[
"hover",
"label colour"
]
]
},
{
"id": "lumalabs.ai-95",
"from": "Luma AI",
"url": "https://www.lumalabs.ai/",
"text": "Try for free",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "warp.dev-97",
"from": "Warp",
"url": "https://www.warp.dev/",
"text": "BOOK A DEMO",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"31 px"
],
[
"hover",
"colour + label colour"
]
]
},
{
"id": "ramp.com-98",
"from": "Ramp",
"url": "https://ramp.com/",
"text": "See a demo",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"double (ring with gap)"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"34 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "granola.ai-101",
"from": "Granola",
"url": "https://www.granola.ai/",
"text": "Download for free",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"56 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "attio.com-102",
"from": "Attio",
"url": "https://www.attio.com/",
"text": "Start for free",
"tags": [
[
"shape",
"round"
],
[
"fill",
"radial"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"36 px"
],
[
"hover",
"colour + label colour"
]
]
},
{
"id": "cursor.com-104",
"from": "Cursor",
"url": "https://www.cursor.com/",
"text": "View announcement",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"43 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "granola.ai-105",
"from": "Granola",
"url": "https://www.granola.ai/",
"text": "New Crunched 2026 is here",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"32 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "anthropic.com-107",
"from": "Anthropic",
"url": "https://www.anthropic.com/",
"text": "Read announcement",
"tags": [
[
"shape",
"round"
],
[
"fill",
"light neutral"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"36 px"
],
[
"hover",
"colour + shadow + label colour"
]
]
},
{
"id": "diabrowser.com-111",
"from": "Dia",
"url": "https://www.diabrowser.com/",
"text": "Join the Waitlist",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"56 px"
],
[
"hover",
"colour + shadow"
]
]
},
{
"id": "decimals.co-112",
"from": "Decimals",
"url": "https://www.decimals.co/",
"text": "How it works",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"gradient"
],
[
"stroke",
"1 px line + inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "nike.com-114",
"from": "Nike",
"url": "https://www.nike.com/",
"text": "Shop Gifts",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"36 px"
],
[
"hover",
"colour + moves"
]
]
},
{
"id": "decimals.co-115",
"from": "Decimals",
"url": "https://www.decimals.co/",
"text": "Get started",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"gradient"
],
[
"stroke",
"1 px line + inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-vapor.laravel.com-2",
"from": "Laravel Vapor (by DesignJoy)",
"by": "DesignJoy",
"url": "https://vapor.laravel.com/",
"text": "Sign In",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"bold"
],
[
"icon",
"none"
],
[
"height",
"58 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-laracon.us-1",
"from": "Laracon (by DesignJoy)",
"by": "DesignJoy",
"url": "https://laracon.us/",
"text": "WATCH THE TALKS",
"tags": [
[
"shape",
"square"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"right"
],
[
"height",
"48 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-hookdeck.com-3",
"from": "Hookdeck (by DesignJoy)",
"by": "DesignJoy",
"url": "https://hookdeck.com/",
"text": "Start for free",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-rye.com-4",
"from": "Rye (by DesignJoy)",
"by": "DesignJoy",
"url": "https://rye.com/",
"text": "Get Started",
"tags": [
[
"shape",
"square"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"58 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-beehiiv.com-7",
"from": "beehiiv (by DesignJoy)",
"by": "DesignJoy",
"url": "https://www.beehiiv.com/",
"text": "Sign up with Google",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"left"
],
[
"height",
"50 px"
],
[
"hover",
"grows 2% + stacked colour layers appear"
]
]
},
{
"id": "w-e2b.dev-9",
"from": "E2B (by basement.studio)",
"by": "basement.studio",
"url": "https://e2b.dev/",
"text": "TALK TO AN ENGINEER",
"tags": [
[
"shape",
"square"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"dither texture appears"
]
]
},
{
"id": "w-e2b.dev-12",
"from": "E2B (by basement.studio)",
"by": "basement.studio",
"url": "https://e2b.dev/",
"text": "START BUILDING",
"tags": [
[
"shape",
"square"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"dither texture appears"
]
]
},
{
"id": "w-harvey.ai-14",
"from": "Harvey (by basement.studio)",
"by": "basement.studio",
"url": "https://www.harvey.ai/",
"text": "Request a Demo",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-mintlify.com-15",
"from": "Mintlify (by basement.studio)",
"by": "basement.studio",
"url": "https://www.mintlify.com/",
"text": "Agent traffic 82.6844 . %",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"light neutral"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"34 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-elevenlabs.io-16",
"from": "ElevenLabs (by basement.studio)",
"by": "basement.studio",
"url": "https://elevenlabs.io/",
"text": "Contact sales",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"44 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-daylightcomputer.com-17",
"from": "Daylight (by basement.studio)",
"by": "basement.studio",
"url": "https://daylightcomputer.com/",
"text": "ORDER NOW",
"tags": [
[
"shape",
"round"
],
[
"fill",
"brand colour"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"height",
"65 px"
],
[
"hover",
"glow in its own colour"
]
]
},
{
"id": "w-trunk.io-19",
"from": "Trunk (by basement.studio)",
"by": "basement.studio",
"url": "https://trunk.io/",
"text": "Book a demo",
"tags": [
[
"shape",
"round"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"54 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-speakeasy.com-20",
"from": "Speakeasy (by basement.studio)",
"by": "basement.studio",
"url": "https://www.speakeasy.com/",
"text": "DEPLOY FOR FREE",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"gradient"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"flat"
],
[
"type",
"mono caps"
],
[
"icon",
"none"
],
[
"height",
"41 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-bfl.ai-23",
"from": "Black Forest Labs (by basement.studio)",
"by": "basement.studio",
"url": "https://bfl.ai/",
"text": "Get started",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"right"
],
[
"height",
"50 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-worldlabs.ai-27",
"from": "World Labs (by basement.studio)",
"by": "basement.studio",
"url": "https://www.worldlabs.ai/",
"text": "Build with Atlas",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"48 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-cal.com-28",
"from": "Cal.com (by basement.studio)",
"by": "basement.studio",
"url": "https://cal.com/",
"text": "Sign up with Google",
"tags": [
[
"shape",
"round"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"1 px line + inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"height",
"64 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-scale.com-34",
"from": "Scale AI (by basement.studio)",
"by": "basement.studio",
"url": "https://scale.com/",
"text": "Get Started",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"40 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-tryprofound.com-36",
"from": "Profound (by basement.studio)",
"by": "basement.studio",
"url": "https://www.tryprofound.com/",
"text": "Get a Demo",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"height",
"32 px"
],
[
"hover",
"no change on the button itself"
]
]
},
{
"id": "w-baseten.co-38",
"from": "Baseten (by basement.studio)",
"by": "basement.studio",
"url": "https://www.baseten.co/",
"text": "Start building",
"tags": [
[
"shape",
"square"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"regular 400"
],
[
"icon",
"right"
],
[
"height",
"36 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "w-rox.com-10",
"from": "Rox (by basement.studio)",
"by": "basement.studio",
"url": "https://www.rox.com/",
"text": "Start now",
"tags": [
[
"shape",
"square"
],
[
"fill",
"gradient"
],
[
"stroke",
"none"
],
[
"depth",
"shadow"
],
[
"type",
"regular 400"
],
[
"icon",
"none"
],
[
"height",
"49 px"
],
[
"hover",
"colour"
]
]
},
{
"id": "hover.dev-Neu Follow Button",
"from": "Hover.dev: Neu Follow Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"square"
],
[
"fill",
"light neutral"
],
[
"stroke",
"2 px line"
],
[
"depth",
"hard offset (on hover)"
],
[
"type",
"caps"
],
[
"icon",
"right"
],
[
"hover",
"shadow + moves"
]
]
},
{
"id": "hover.dev-Marquee Button",
"from": "Hover.dev: Marquee Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"light neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"none"
],
[
"hover",
"label scrolls"
]
]
},
{
"id": "hover.dev-Dot Expand Button",
"from": "Hover.dev: Dot Expand Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"pill"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"none"
],
[
"depth",
"flat"
],
[
"type",
"medium"
],
[
"icon",
"left"
],
[
"hover",
"colour + label colour"
]
]
},
{
"id": "hover.dev-Gradient Shadow Button",
"from": "Hover.dev: Gradient Shadow Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"dark neutral"
],
[
"stroke",
"gradient line"
],
[
"depth",
"glow"
],
[
"type",
"semibold"
],
[
"icon",
"none"
],
[
"hover",
"shadow"
]
]
},
{
"id": "hover.dev-Rounded Slide Button",
"from": "Hover.dev: Rounded Slide Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"brand colour"
],
[
"stroke",
"1 px line"
],
[
"depth",
"flat"
],
[
"type",
"caps"
],
[
"icon",
"left"
],
[
"hover",
"fill slides away"
]
]
},
{
"id": "hover.dev-Shiny Button",
"from": "Hover.dev: Shiny Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"soft"
],
[
"fill",
"gradient"
],
[
"stroke",
"inner highlight"
],
[
"depth",
"shadow"
],
[
"type",
"medium"
],
[
"icon",
"none"
],
[
"hover",
"colour + shadow"
]
]
},
{
"id": "hover.dev-AI Button",
"from": "Hover.dev: AI Button",
"url": "https://www.hover.dev/components/buttons",
"text": "gallery component",
"tags": [
[
"shape",
"sharp"
],
[
"fill",
"gradient"
],
[
"stroke",
"none"
],
[
"depth",
"glow"
],
[
"type",
"mono"
],
[
"icon",
"none"
],
[
"hover",
"colour"
]
]
}
],
"tally": {
"Shape": [
[
"pill",
30
],
[
"soft",
12
],
[
"sharp",
8
],
[
"round",
7
],
[
"square",
7
]
],
"Fill": [
[
"light neutral",
20
],
[
"brand colour",
17
],
[
"dark neutral",
12
],
[
"ghost",
5
],
[
"gradient",
5
],
[
"tint",
2
],
[
"radial",
2
],
[
"glass",
1
]
],
"Stroke": [
[
"none",
38
],
[
"1 px line",
11
],
[
"inner highlight",
6
],
[
"1 px line + inner highlight",
4
],
[
"2 px line",
3
],
[
"double (ring with gap)",
2
]
],
"Depth": [
[
"flat",
52
],
[
"shadow",
11
],
[
"ledge",
1
]
],
"Type": [
[
"regular 400",
25
],
[
"medium",
24
],
[
"semibold",
5
],
[
"caps",
5
],
[
"mono caps",
3
],
[
"bold",
1
],
[
"mono",
1
]
],
"Icon": [
[
"none",
41
],
[
"right",
14
],
[
"left",
9
]
],
"Hover changes": [
[
"no change on the button itself",
33
],
[
"colour",
13
],
[
"colour + label colour",
4
],
[
"colour + shadow",
3
],
[
"shadow",
3
],
[
"colour + moves",
3
],
[
"moves",
2
]
]
},
"filters": [
"DesignJoy",
"basement.studio",
"pill",
"square",
"sharp",
"gradient",
"radial",
"ghost",
"caps",
"mono caps",
"right",
"left"
]
};
