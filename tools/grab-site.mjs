#!/usr/bin/env node
// grab-site: everything a new client's current website holds, saved into that client's folder in one run.
//
//   node tools/grab-site.mjs <site address> --out <client folder> [--name "Business name"] [--max-pages 40]
//
// What it saves in <out>/site-grab/:
//   screenshots/   every page read, full length, on desktop (1440) and phone (390): the "before" record
//   photos/        every photo on the site at its full original size, biggest first (001-..., 002-...)
//   logos/         logo files, SVG included
//   small/         images under 500px (icons, badges, thumbnails), kept in case one is needed
//   sheets/        contact sheets: numbered thumbnails, 20 to a sheet, to look over every photo at once
//   photos.csv     one row per photo: number, file, size, pages it is on, alt text, credit, flags, source address
//   pages.json     every page read: address, title, headings, words (for the audit and the copy setup)
//   README.md      the summary: platform, pages, photo counts, what was flagged, what failed
//   tags.json      one blank entry per photo, for the photo index (tools/photo-index.mjs): Claude tags every photo
//                  from the contact sheets, then photo-index.mjs builds the searchable index page
//
// Client photos are private: point --out at the client's private folder (project files or the clients repo's
// gitignored media), never at this public repository.
//
// Built from the site reader and photo finder in Flagship OS (capture.ts, sitePhotos.ts), reworked to download the
// originals instead of only measuring them. What it learned there, kept here:
//   - The largest file a srcset or <picture> offers, else the file a lazy loader holds back, else src.
//   - WordPress serves photo-1024x683.jpg while photo.jpg sits beside it; Wix serves /v1/fill/ copies of the media
//     file. The original is tried first and kept when it is bigger.
//   - Sizes come from the file's own header, not from how big the page drew it.
//   - Under 500px on its longest side is an icon, badge or thumbnail, not a photograph.
//   - Quick checks for photos that may not be theirs: a stock library in the address or file credit, another
//     company's website serving it, another business credited inside the file. Evidence only, shown as flags.
//   - Pages are scrolled so lazy images load; a "too many requests" answer slows the read down instead of failing.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { launch } from './browser.mjs';
import { blankTags } from './photo-index.mjs';

// ---------- arguments ----------
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const site = args.find((a) => /^https?:\/\//.test(a) || /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(a));
const outRoot = opt('--out', null);
if (!site || !outRoot) {
  console.error('Usage: node tools/grab-site.mjs <site address> --out <client folder> [--name "Business name"] [--max-pages 40]');
  process.exit(2);
}
const START = /^https?:\/\//.test(site) ? site : `https://${site}`;
const NAME = opt('--name', '');
const MAX_PAGES = Number(opt('--max-pages', 40));
const OUT = path.join(outRoot, 'site-grab');
const DIRS = ['screenshots', 'photos', 'logos', 'small', 'sheets'].map((d) => path.join(OUT, d));
for (const d of DIRS) fs.mkdirSync(d, { recursive: true });

// ---------- constants ----------
const UA_DESKTOP = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
const NAV_TIMEOUT = 30_000;
const SHOT_MAX_H = 16_000;          // a full-length screenshot is cut here; endless pages would otherwise never finish
const MIN_SIDE = 500;
const MAX_FILE = 30 * 1024 * 1024;
const SKIP = /\.(pdf|jpe?g|png|webp|gif|avif|svg|zip|docx?|xlsx?|mp4|mov|mp3)$|\/(wp-json|wp-admin|wp-login\.php|feed|cart|checkout|my-account|account|login|signin|register|tag|tags|author|category|categories|search|cdn-cgi|xmlrpc\.php|comments)(\/|$)|\/page\/\d+/i;
const BLOG = /\/(blog|news|articles?|posts?|insights|tips|resources|guides?)(\/|$)|\/20\d\d\/\d\d\//;
const BOT_CHECK = /checking (the site connection security|your browser)|verify(ing)? (that )?you are (a )?human|just a moment\.\.\.|attention required/i;
const PLATFORM_HOSTS = /(^|\.)(wixstatic\.com|parastorage\.com|squarespace-cdn\.com|squarespace\.com|sqspcdn\.com|shopify\.com|shopifycdn\.com|cloudfront\.net|amazonaws\.com|googleusercontent\.com|ggpht\.com|gstatic\.com|googleapis\.com|imgix\.net|cloudinary\.com|website-files\.com|webflow\.com|wsimg\.com|godaddysites\.com|secureserver\.net|weebly\.com|editmysite\.com|hubspotusercontent[\w-]*\.net|hubspot\.net|hubfs\.net|wordpress\.com|wp\.com|b-cdn\.net|cdninstagram\.com|fbcdn\.net|jimcdn\.com|strikinglycdn\.com|zyrosite\.com|cdn-website\.com|multiscreensite\.com|houzz\.com|hzcdn\.com|jsdelivr\.net|fastly\.net|akamaized\.net|azureedge\.net|wpenginepowered\.com|wpengine\.com|nitrocdn\.com|leadconnectorhq\.com|msgsndr\.com|filesafe\.space|imagedelivery\.net|kinstacdn\.com|wpmucdn\.com|flywheelsites\.com|sgcdn\.com|rocketcdn\.me|exactdn\.com|optimole\.com|shortpixel\.ai|gumlet\.io|framerusercontent\.com|ctfassets\.net|prismic\.io|sanity\.io|storyblok\.com|vercel-storage\.com)$/i;
const STOCK = /(getty ?images|gettyimages|istock(photo)?|shutterstock|adobe ?stock|adobestock|stock\.adobe|depositphotos|dreamstime|123rf|freepik|pexels|unsplash|pixabay|bigstock(photo)?|alamy|envato|stocksy|rawpixel|vecteezy)/i;
const ADOBE_ID = /(^|[^0-9])\d{2,4}_F_\d{6,}/;
const BUSINESS = /\b(inc|ltd|llc|corp|company|construction|contracting|contractors?|renovations?|builders?|homes|design|interiors|architects?|studios?|group)\b/i;

const bare = (h) => h.toLowerCase().replace(/^www\./, '');
const cleanImg = (u) => u.replace(/[?#].*$/, '');
const normUrl = (u) => { try { const x = new URL(u); x.hash = ''; x.search = ''; return x.href.replace(/\/$/, ''); } catch { return u; } };
const msg = (e) => (e instanceof Error ? e.message.split('\n')[0] : String(e));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const slugOf = (u) => { const p = new URL(u).pathname.replace(/^\/|\/$/g, ''); return (p || 'home').replace(/[^a-z0-9]+/gi, '-').slice(0, 60).toLowerCase(); };
const log = (s) => process.stdout.write(s + '\n');

// ---------- file headers: true size, type, credit ----------
function imageType(b) {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpg';
  if (b.readUInt32BE(0) === 0x89504e47) return 'png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (/ftyp(avif|avis|heic|mif1)/.test(b.toString('ascii', 4, 12))) return 'avif';
  if (b.toString('ascii', 0, 3) === 'GIF') return 'gif';
  if (/<svg[\s>]/i.test(b.toString('utf8', 0, Math.min(b.length, 2000)))) return 'svg';
  return null;
}
function imageSize(b) {
  try {
    if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (b.length > 30 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const k = b.toString('ascii', 12, 16);
      if (k === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
      if (k === 'VP8L') { const n = b.readUInt32LE(21); return { w: (n & 0x3fff) + 1, h: ((n >> 14) & 0x3fff) + 1 }; }
      if (k === 'VP8X') return { w: (b.readUIntLE(24, 3) & 0xffffff) + 1, h: (b.readUIntLE(27, 3) & 0xffffff) + 1 };
      return null;
    }
    if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
        const len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
        i += 2 + len;
      }
      return null;
    }
    if (b.length > 16 && /ftyp(avif|avis|heic|mif1)/.test(b.toString('ascii', 4, 12))) {
      const j = b.indexOf('ispe'); if (j > 0 && j + 16 <= b.length) return { w: b.readUInt32BE(j + 8), h: b.readUInt32BE(j + 12) };
    }
  } catch { /* unreadable header: size unknown */ }
  return null;
}
function readCredit(buf) {
  const found = [];
  const push = (s) => { const t = String(s ?? '').replace(/\0/g, '').replace(/\s+/g, ' ').trim(); if (t.length >= 2 && t.length <= 300 && /[a-z]/i.test(t) && !found.some((f) => f.toLowerCase() === t.toLowerCase())) found.push(t); };
  try {
    const head = buf.subarray(0, 262_144);
    const ex = head.indexOf('Exif\0\0');
    if (ex >= 0) {
      const t = ex + 6, le = head.toString('ascii', t, t + 2) === 'II';
      const u16 = (o) => (le ? head.readUInt16LE(o) : head.readUInt16BE(o)), u32 = (o) => (le ? head.readUInt32LE(o) : head.readUInt32BE(o));
      const ifd = t + u32(t + 4), count = u16(ifd);
      for (let i = 0; i < count && ifd + 2 + i * 12 + 12 <= head.length; i++) {
        const e = ifd + 2 + i * 12, tag = u16(e), type = u16(e + 2), n = u32(e + 4);
        if ((tag !== 0x8298 && tag !== 0x013b) || type !== 2 || n === 0 || n > 400) continue;
        const at = n <= 4 ? e + 8 : t + u32(e + 8);
        if (at + n <= head.length) push(head.toString('utf8', at, at + n));
      }
    }
    const text = head.toString('latin1');
    const x = text.indexOf('<x:xmpmeta');
    if (x >= 0) {
      const end = text.indexOf('</x:xmpmeta>', x);
      const xmp = Buffer.from(text.slice(x, end > x ? end + 12 : x + 60_000), 'latin1').toString('utf8');
      for (const tag of ['dc:rights', 'dc:creator', 'photoshop:Credit', 'photoshop:Source']) {
        const a = new RegExp(`${tag}="([^"]{2,300})"`).exec(xmp); if (a) push(a[1]);
        const el = new RegExp(`<${tag}>([\\s\\S]{0,1200}?)</${tag}>`).exec(xmp);
        if (el) { const li = /<rdf:li[^>]*>([^<]{2,300})<\/rdf:li>/.exec(el[1]); push(li ? li[1] : el[1].replace(/<[^>]+>/g, ' ')); }
      }
    }
  } catch { /* damaged header: no credit read */ }
  const out = found.filter((f) => !/^(unknown|none|copyright|all rights reserved|photographer|picasa|adobe photoshop.*)$/i.test(f));
  return out.length ? out.join(' / ').slice(0, 300) : '';
}
function quickChecks(url, credit, ownHosts) {
  const out = [];
  let u; try { u = new URL(url); } catch { return out; }
  let host = bare(u.hostname);
  if (/^i\d\.wp\.com$/.test(host)) { const first = u.pathname.split('/')[1] ?? ''; if (first.includes('.')) host = bare(first); }
  let file = u.pathname.split('/').pop() ?? '';
  try { file = decodeURIComponent(file); } catch { /* keep */ }
  const own = [...ownHosts].some((o) => host === o || host.endsWith(`.${o}`));
  if (!own && !PLATFORM_HOSTS.test(host)) out.push(`served from another website (${host})`);
  const stock = STOCK.exec(`${host} ${file}`) ?? (ADOBE_ID.test(file) ? ['Adobe Stock'] : null);
  if (stock) out.push(`stock library in the address (${stock[0]})`);
  if (credit) {
    const cs = STOCK.exec(credit);
    const words = NAME.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    const theirs = words.some((w) => credit.toLowerCase().includes(w));
    if (cs && !stock) out.push(`stock library credited in the file (${cs[0]})`);
    else if (!cs && !theirs && BUSINESS.test(credit)) out.push(`another business credited in the file (${credit.slice(0, 60)})`);
  }
  return out;
}
const wpOriginal = (u) => { const m = cleanImg(u).match(/^(.*)-\d{2,4}x\d{2,4}(\.(jpe?g|png|webp))$/i); return m ? m[1] + m[2] : null; };
const wixOriginal = (u) => { const m = cleanImg(u).match(/^(https:\/\/static\.wixstatic\.com\/media\/[^/]+)\/v1\//i); return m ? m[1] : null; };

async function download(url) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA_DESKTOP, Accept: 'image/avif,image/webp,image/*,*/*' }, redirect: 'follow', signal: AbortSignal.timeout(45_000) });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    return buf.length && buf.length <= MAX_FILE ? buf : null;
  } catch { return null; }
}

// ---------- reading a page ----------
const EXTRACT = String.raw`(() => {
  function abs(u) { try { return new URL(u, location.href).href; } catch (e) { return null; } }
  function best(srcset) {
    var bu = null, bw = 0;
    (srcset || "").split(",").forEach(function (part) {
      var bits = part.trim().split(/\s+/); var w = parseInt(bits[1] || "", 10) || 0;
      if (bits[0] && w >= bw) { bw = w; bu = bits[0]; }
    });
    return bu ? { url: abs(bu), w: bw } : null;
  }
  var imgs = [];
  function add(u, alt, el) {
    if (!u || u.indexOf("data:") === 0) return;
    var r = el.getBoundingClientRect();
    imgs.push({ url: u, alt: (alt || "").slice(0, 200), w: Math.round(r.width), h: Math.round(r.height) });
  }
  document.querySelectorAll("img").forEach(function (im) {
    var b = best(im.getAttribute("srcset")) || best(im.getAttribute("data-srcset")) || best(im.getAttribute("data-lazy-srcset"));
    var pic = im.closest("picture");
    if (pic) pic.querySelectorAll("source").forEach(function (s) { var c = best(s.getAttribute("srcset") || s.getAttribute("data-srcset")); if (c && (!b || c.w > b.w)) b = c; });
    var lazy = im.getAttribute("data-src") || im.getAttribute("data-lazy-src") || im.getAttribute("data-original") || im.getAttribute("data-large_image") || im.getAttribute("data-lazyload");
    var cur = im.currentSrc || im.src || "";
    var standIn = !cur || cur.indexOf("data:") === 0 || /(placeholder|blank|spacer|transparent|lazy|loading|1x1)[^/]*\.(gif|png|svg|jpe?g|webp)(\?|$)/i.test(cur);
    var u = b && b.url ? b.url : (standIn && lazy && /^(https?:)?\/\/|^\//.test(lazy)) ? abs(lazy) : cur;
    var wix = /([0-9a-f]{6}_[0-9a-f]{32}(?:~mv2)?\.(?:jpe?g|png|webp))/i.exec((u || "") + " " + (lazy || ""));
    if (wix && String(u || "").indexOf("static.wixstatic.com") < 0) u = "https://static.wixstatic.com/media/" + wix[1];
    add(u ? abs(u) : null, im.alt || im.title || "", im);
  });
  document.querySelectorAll("[data-bg],[data-background],[data-background-image],[data-bg-image]").forEach(function (el) {
    var v = el.getAttribute("data-bg") || el.getAttribute("data-background") || el.getAttribute("data-background-image") || el.getAttribute("data-bg-image") || "";
    if (!v.trim()) return;
    var m = /url\(["']?([^"')]+)["']?\)/.exec(v); add(abs(m ? m[1] : v.trim()), el.getAttribute("aria-label") || "", el);
  });
  document.querySelectorAll("wow-image[data-image-info]").forEach(function (el) {
    try { var info = JSON.parse(el.getAttribute("data-image-info") || "{}"); var d = info.imageData || info;
      if (d && d.uri) add("https://static.wixstatic.com/media/" + d.uri, d.alt || "", el); } catch (e) {}
  });
  document.querySelectorAll("body *").forEach(function (el) {
    var bg = getComputedStyle(el).backgroundImage;
    if (!bg || bg.indexOf("url(") < 0) return;
    var re = /url\(["']?([^"')]+)["']?\)/g, m;
    while ((m = re.exec(bg))) add(abs(m[1]), el.getAttribute("aria-label") || "", el);
  });
  var og = document.querySelector("meta[property='og:image']");
  if (og && og.content) imgs.push({ url: abs(og.content), alt: "[share image]", w: 0, h: 0 });
  var links = [];
  document.querySelectorAll("a[href]").forEach(function (a) { var h = abs(a.getAttribute("href")); if (h) links.push({ href: h, nav: !!a.closest("header, nav, [role=navigation]") }); });
  var heads = [];
  document.querySelectorAll("h1, h2, h3").forEach(function (h) { var t = (h.innerText || "").trim(); if (t.length > 1) heads.push(h.tagName + ": " + t.slice(0, 200)); });
  var text = ((document.body && document.body.innerText) || "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  var html = document.documentElement.outerHTML.slice(0, 300000);
  var platform = /wp-content|wp-includes/i.test(html) ? "WordPress" : /static\.wixstatic|wix\.com/i.test(html) ? "Wix" : /squarespace/i.test(html) ? "Squarespace" : /webflow/i.test(html) ? "Webflow" : /shopify/i.test(html) ? "Shopify" : /godaddy|secureserver|wsimg/i.test(html) ? "GoDaddy" : /weebly/i.test(html) ? "Weebly" : /hubspot/i.test(html) ? "HubSpot" : /framer/i.test(html) ? "Framer" : "";
  return { title: document.title || "", text: text.slice(0, 60000), headings: heads, imgs: imgs, links: links, platform: platform };
})()`;

async function goto(page, url) {
  const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
  if (res && res.status() === 429) throw new Error('HTTP 429');
  if (res && res.status() >= 400) throw new Error(`HTTP ${res.status()}`);
}
async function settle(page) {
  await page.waitForLoadState('load', { timeout: 10_000 }).catch(() => {});
  await page.waitForTimeout(600);
  for (let i = 0; i < 5; i++) {
    const t = String(await page.evaluate("document.body ? document.body.innerText.slice(0, 3000) : ''").catch(() => ''));
    if (t.length > 1500 || !BOT_CHECK.test(t)) break;
    await page.waitForTimeout(3000);
  }
  await page.evaluate(`(async () => {
    var max = Math.min(${SHOT_MAX_H}, (document.body && document.body.scrollHeight) || 0);
    for (var y = 0; y < max; y += 600) { window.scrollTo(0, y); await new Promise(function (r) { setTimeout(r, 120); }); }
    window.scrollTo(0, 0);
  })()`).catch(() => {});
  await page.waitForTimeout(500);
}
async function fullShot(page, file) {
  const h = await page.evaluate('Math.max(document.body ? document.body.scrollHeight : 0, document.documentElement.scrollHeight)').catch(() => 0);
  const vp = page.viewportSize();
  if (h > SHOT_MAX_H) await page.screenshot({ path: file, type: 'jpeg', quality: 78, clip: { x: 0, y: 0, width: vp.width, height: SHOT_MAX_H } });
  else await page.screenshot({ path: file, type: 'jpeg', quality: 78, fullPage: true });
}

// ---------- contact sheets from the downloaded files ----------
const SHEET = String.raw`(async (items) => {
  var failed = [];
  for (var i = 0; i < items.length; i += 3) {
    await Promise.all(items.slice(i, i + 3).map(function (it) {
      var c = document.getElementById("c" + it.n);
      return new Promise(function (done) {
        var im = new Image(); im.decoding = "async";
        var release = function () { im.onload = null; im.onerror = null; im.removeAttribute("src"); };
        var t = setTimeout(function () { release(); failed.push(it.n); done(); }, 20000);
        im.onload = function () { clearTimeout(t);
          try { var s = Math.min(c.width / im.naturalWidth, c.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
            c.getContext("2d").drawImage(im, (c.width - w) / 2, (c.height - h) / 2, w, h); } catch (e) { failed.push(it.n); }
          release(); done(); };
        im.onerror = function () { clearTimeout(t); release(); failed.push(it.n); done(); };
        im.src = it.src;
      });
    }));
  }
  return failed;
})`;

// ---------- main ----------
const t0 = Date.now();
const errors = [];
const browser = await launch();
const pages = [];
const seenImgs = new Map();         // clean url -> { url, alt, pages[], drawnW, drawnH }
let platform = '';
let finalUrl = START;
const ownHosts = new Set();
try {
  const ctx = await browser.newContext({ viewport: DESKTOP, userAgent: UA_DESKTOP, locale: 'en-CA', ignoreHTTPSErrors: true });
  ctx.setDefaultNavigationTimeout(NAV_TIMEOUT);
  await ctx.route('**/*', (r) => (r.request().resourceType() === 'media' ? r.abort() : r.continue()));
  const phoneCtx = await browser.newContext({ viewport: PHONE, userAgent: UA_MOBILE, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: 'en-CA', ignoreHTTPSErrors: true });
  phoneCtx.setDefaultNavigationTimeout(NAV_TIMEOUT);
  await phoneCtx.route('**/*', (r) => (r.request().resourceType() === 'media' ? r.abort() : r.continue()));
  let page = await ctx.newPage();
  const phone = await phoneCtx.newPage();

  const queue = [{ url: START, prio: 0, order: 0 }];
  const queued = new Set([normUrl(START)]);
  const done = new Set();
  let order = 1, politeMs = 0;
  const sameSite = (u) => ownHosts.has(bare(u.hostname));
  ownHosts.add(bare(new URL(START).hostname));

  // The sitemap adds pages the menu hides (project pages, older services).
  for (const sm of ['/sitemap.xml', '/sitemap_index.xml', '/wp-sitemap.xml']) {
    try {
      const r = await fetch(new URL(sm, START), { headers: { 'User-Agent': UA_DESKTOP }, signal: AbortSignal.timeout(15_000) });
      if (!r.ok) continue;
      const xml = await r.text();
      const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
      const subs = locs.filter((l) => /\.xml(\?|$)/.test(l)).slice(0, 8);
      const posts = new Set(); // blog posts from a WordPress post sitemap: read after the site's own pages
      for (const s of subs) {
        try { const rr = await fetch(s, { headers: { 'User-Agent': UA_DESKTOP }, signal: AbortSignal.timeout(15_000) }); if (rr.ok) { const got = [...(await rr.text()).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&')); locs.push(...got); if (/post-sitemap|news-sitemap/i.test(s)) got.forEach((g) => posts.add(g)); } } catch { /* skip */ }
      }
      for (const l of locs) {
        if (/\.xml(\?|$)/.test(l)) continue;
        let u; try { u = new URL(l); } catch { continue; }
        const n = normUrl(u.href);
        if (queued.has(n) || SKIP.test(u.pathname)) continue;
        queued.add(n); queue.push({ url: n, prio: BLOG.test(u.pathname) ? 5 : posts.has(l) ? 4 : 3, order: order++, sitemapHost: bare(u.hostname) });
      }
      break;
    } catch { /* no sitemap */ }
  }

  let n = 0;
  while (queue.length && pages.length < MAX_PAGES) {
    queue.sort((a, b) => a.prio - b.prio || a.order - b.order);
    const next = queue.shift();
    if (next.sitemapHost && !ownHosts.has(next.sitemapHost)) continue;
    if (politeMs) await sleep(politeMs);
    if (n > 0 && n % 10 === 0) { await page.close().catch(() => {}); page = await ctx.newPage(); }
    n++;
    try {
      await goto(page, next.url);
      await settle(page);
      const at = page.url();
      if (pages.length === 0) { finalUrl = at; ownHosts.add(bare(new URL(at).hostname)); }
      const atN = normUrl(at);
      if (done.has(atN) || !sameSite(new URL(at))) continue;
      done.add(atN);
      const got = await page.evaluate(EXTRACT);
      if (!platform && got.platform) platform = got.platform;
      const num = String(pages.length + 1).padStart(2, '0');
      const base = `${num}-${slugOf(at)}`;
      await fullShot(page, path.join(OUT, 'screenshots', `${base}-desktop.jpg`)).catch((e) => errors.push(`desktop screenshot ${at}: ${msg(e)}`));
      try { await goto(phone, at); await settle(phone); await fullShot(phone, path.join(OUT, 'screenshots', `${base}-phone.jpg`)); }
      catch (e) { errors.push(`phone screenshot ${at}: ${msg(e)}`); }
      const p = new URL(at).pathname || '/';
      pages.push({ url: at, title: got.title, headings: got.headings, text: got.text, screenshots: [`screenshots/${base}-desktop.jpg`, `screenshots/${base}-phone.jpg`] });
      log(`page ${pages.length}: ${at} (${got.imgs.length} images)`);
      for (const im of got.imgs) {
        if (!im.url || /favicon|sprite|spinner|loader|gravatar|emoji|\/pixel\./i.test(im.url)) continue;
        if (im.w > 0 && im.h > 0 && im.w < 40 && im.h < 40) continue;
        const k = cleanImg(im.url);
        const e = seenImgs.get(k) ?? { url: im.url, alt: '', pages: [], drawnW: 0, drawnH: 0 };
        if (!e.pages.includes(p)) e.pages.push(p);
        e.drawnW = Math.max(e.drawnW, im.w); e.drawnH = Math.max(e.drawnH, im.h);
        if (!e.alt && im.alt) e.alt = im.alt;
        seenImgs.set(k, e);
      }
      for (const l of got.links) {
        let u; try { u = new URL(l.href); } catch { continue; }
        if (!/^https?:$/.test(u.protocol) || !sameSite(u) || SKIP.test(u.pathname)) continue;
        const nn = normUrl(u.href);
        const prio = BLOG.test(u.pathname) ? 5 : l.nav ? 1 : 2;
        // A page the sitemap queued first (prio 3 or 4) moves up when the menu or a page links to it: otherwise a
        // WordPress site's post sitemap (often 100+ posts) is read before the service and About pages the menu shows.
        if (queued.has(nn)) { const q = queue.find((x) => x.url === nn); if (q && q.prio > prio) q.prio = prio; continue; }
        queued.add(nn);
        queue.push({ url: nn, prio, order: order++ });
      }
    } catch (e) {
      if (/HTTP 429/.test(msg(e)) && !next.retried) { politeMs = Math.min(8000, politeMs ? politeMs * 2 : 2500); queue.unshift({ ...next, prio: -1, retried: true }); continue; }
      errors.push(`page ${next.url}: ${msg(e)}`);
    }
  }
  await ctx.close().catch(() => {});
  await phoneCtx.close().catch(() => {});
  const leftUnread = queue.filter((q) => !q.sitemapHost || ownHosts.has(q.sitemapHost)).length;

  // ---------- photos: original files, true sizes, flags ----------
  log(`downloading ${seenImgs.size} images...`);
  const photos = [], logos = [], small = [];
  const byHash = new Map();
  const one = async (im) => {
    let url = im.url;
    let buf = null;
    const orig = wpOriginal(url) ?? wixOriginal(url);
    if (orig && orig !== cleanImg(url)) {
      const ob = await download(orig);
      const os = ob ? imageSize(ob) : null;
      if (ob && os) { buf = ob; url = orig; }
    }
    if (!buf) buf = await download(url);
    if (!buf) { errors.push(`photo would not download: ${url}`); return; }
    const type = imageType(buf);
    if (!type) return;
    const hash = crypto.createHash('sha1').update(buf).digest('hex');
    if (byHash.has(hash)) { const prev = byHash.get(hash); for (const p of im.pages) if (!prev.pages.includes(p)) prev.pages.push(p); return; }
    const size = type === 'svg' ? null : imageSize(buf);
    const isLogo = /logo/i.test(`${cleanImg(url).split('/').pop()} ${im.alt}`);
    if (type === 'svg' && !isLogo) return;
    const rec = { url, buf, type, w: size?.w ?? 0, h: size?.h ?? 0, kb: Math.round(buf.length / 1024), alt: im.alt, pages: [...im.pages], hash };
    byHash.set(hash, rec);
    if (isLogo) { logos.push(rec); return; }
    if (type === 'gif' || !size || Math.max(size.w, size.h) < MIN_SIDE) { small.push(rec); return; }
    rec.credit = readCredit(buf);
    rec.flags = quickChecks(url, rec.credit, ownHosts);
    photos.push(rec);
  };
  const list = [...seenImgs.values()];
  for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(one));

  // One outside host holding a big share of the photos is their own photo store, not borrowing.
  const hostCount = new Map();
  for (const p of photos) for (const f of p.flags) { const h = /served from another website \((.+)\)/.exec(f)?.[1]; if (h) hostCount.set(h, (hostCount.get(h) ?? 0) + 1); }
  const stores = new Set([...hostCount].filter(([, c]) => c >= 5 && c >= 0.25 * photos.length).map(([h]) => h));
  for (const p of photos) p.flags = p.flags.filter((f) => { const h = /served from another website \((.+)\)/.exec(f)?.[1]; return !(h && stores.has(h)); });

  photos.sort((a, b) => b.w * b.h - a.w * a.h);
  const nameOf = (u) => { let f = cleanImg(u).split('/').pop() || 'photo'; try { f = decodeURIComponent(f); } catch { /* keep */ } return f.replace(/\.[a-z0-9]+$/i, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 50).toLowerCase() || 'photo'; };
  photos.forEach((p, i) => {
    p.n = i + 1;
    p.file = `photos/${String(p.n).padStart(3, '0')}-${nameOf(p.url)}.${p.type}`;
    fs.writeFileSync(path.join(OUT, p.file), p.buf);
  });
  small.forEach((p, i) => { p.file = `small/${String(i + 1).padStart(3, '0')}-${nameOf(p.url)}.${p.type}`; fs.writeFileSync(path.join(OUT, p.file), p.buf); });
  logos.forEach((p, i) => { p.file = `logos/${String(i + 1).padStart(2, '0')}-${nameOf(p.url)}.${p.type}`; fs.writeFileSync(path.join(OUT, p.file), p.buf); });

  // ---------- contact sheets ----------
  const sheetCtx = await browser.newContext({ viewport: { width: 1600, height: 400 } });
  const sp = await sheetCtx.newPage();
  const sheets = [];
  const failedThumbs = [];
  const PER = 20, COLS = 5;
  for (let i = 0; i < photos.length; i += PER) {
    const part = photos.slice(i, i + PER);
    const tiles = part.map((p) => `<div class="t"><canvas id="c${p.n}" width="600" height="450"></canvas><b>#${p.n} · ${p.w}×${p.h}${p.flags.length ? ' · flagged' : ''}</b></div>`).join('');
    const html = `<!doctype html><html><body style="margin:0;background:#1d1d1d;display:grid;grid-template-columns:repeat(${COLS},1fr);gap:6px;padding:6px;font:600 16px system-ui,sans-serif;color:#fff"><style>.t{position:relative;aspect-ratio:4/3;background:#333}.t canvas{width:100%;height:100%;display:block}.t b{position:absolute;left:6px;top:6px;background:#000c;padding:2px 7px;border-radius:4px}</style>${tiles}</body></html>`;
    const sheetFile = path.join(OUT, 'sheets', `sheet-${String(sheets.length + 1).padStart(2, '0')}.html`);
    fs.writeFileSync(sheetFile, html);
    await sp.goto('file://' + path.resolve(sheetFile));
    const items = part.map((p) => ({ n: p.n, src: 'file://' + path.resolve(OUT, p.file) }));
    const bad = await sp.evaluate(`${SHEET}(${JSON.stringify(items)})`).catch(() => items.map((x) => x.n));
    failedThumbs.push(...bad);
    const jpg = sheetFile.replace(/\.html$/, '.jpg');
    await sp.screenshot({ path: jpg, type: 'jpeg', quality: 75, fullPage: true });
    fs.unlinkSync(sheetFile);
    sheets.push(path.relative(OUT, jpg));
  }
  await sheetCtx.close().catch(() => {});

  // ---------- records ----------
  const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = ['number,file,width,height,kb,pages,alt,credit,flags,source']
    .concat(photos.map((p) => [p.n, p.file, p.w, p.h, p.kb, p.pages.join(' '), p.alt, p.credit, p.flags.join('; '), p.url].map(csvCell).join(',')))
    .join('\n');
  fs.writeFileSync(path.join(OUT, 'photos.csv'), csv + '\n');
  const tagsFile = path.join(OUT, 'tags.json');
  if (!fs.existsSync(tagsFile)) fs.writeFileSync(tagsFile, JSON.stringify(blankTags(photos, NAME), null, 1));
  fs.writeFileSync(path.join(OUT, 'pages.json'), JSON.stringify(pages, null, 1));

  const flagged = photos.filter((p) => p.flags.length);
  const reasons = {};
  for (const p of flagged) for (const f of p.flags) { const k = f.replace(/\s*\(.*$/, ''); reasons[k] = (reasons[k] ?? 0) + 1; }
  const mins = ((Date.now() - t0) / 60000).toFixed(1);
  const readme = `# Site grab: ${NAME || new URL(finalUrl).hostname}

Read ${new Date().toISOString().slice(0, 10)} from ${finalUrl}${platform ? ` (built on ${platform})` : ''} in ${mins} minutes.

| | |
|---|---|
| Pages read | ${pages.length}${leftUnread ? ` (${leftUnread} more links left unread at the ${MAX_PAGES}-page limit)` : ''} |
| Screenshots | ${pages.length * 2}, desktop and phone, full length (cut at ${SHOT_MAX_H}px) |
| Photos saved | ${photos.length}, full size, biggest first, in \`photos/\` |
| Logos | ${logos.length}, in \`logos/\` |
| Small images | ${small.length} (icons, badges, thumbnails under ${MIN_SIDE}px), in \`small/\`, not on the sheets |
| Contact sheets | ${sheets.length}, 20 photos each, in \`sheets/\` |
| Flagged, may not be theirs | ${flagged.length}${flagged.length ? ': ' + Object.entries(reasons).map(([k, v]) => `${k} (${v})`).join(', ') : ''} |
| Problems | ${errors.length}${failedThumbs.length ? `; ${failedThumbs.length} photos would not draw on the sheets` : ''} |

A flag is evidence, not a verdict: check flagged photos with the client before using them. Photo numbers match
the contact sheets and \`photos.csv\`. \`pages.json\` holds every page's title, headings and words.

Next: tag every photo in \`tags.json\` from the contact sheets, then run
\`node tools/photo-index.mjs <client folder>\` to build the photo index.

## Pages
${pages.map((p, i) => `${i + 1}. ${p.url}${p.title ? ` (${p.title.slice(0, 80)})` : ''}`).join('\n')}
${flagged.length ? `\n## Flagged photos\n${flagged.map((p) => `- #${p.n} ${p.file}: ${p.flags.join('; ')}`).join('\n')}\n` : ''}${errors.length ? `\n## Problems\n${errors.slice(0, 60).map((e) => `- ${e}`).join('\n')}\n` : ''}`;
  fs.writeFileSync(path.join(OUT, 'README.md'), readme);
  log(`\ndone in ${mins} min: ${pages.length} pages, ${photos.length} photos, ${logos.length} logos, ${flagged.length} flagged, ${errors.length} problems`);
  log(`saved in ${OUT}`);
} finally {
  await browser.close().catch(() => {});
}
