#!/usr/bin/env node
// photo-index: turns a site grab into a photo index the designer can search, filter and pick from.
//
//   node tools/photo-index.mjs <client folder> [--name "Business name"]
//
// Two steps, run after grab-site.mjs:
//   1. Tagging (Claude, by eye). grab-site writes <client>/site-grab/tags.json with one blank entry per photo, keyed by
//      the photo number on the contact sheets. Look at every sheet (and the full file when a tile is unclear) and fill
//      in every photo. A machine can't judge a photo from its file name or alt text; the tags come from looking.
//   2. This script checks the tags and builds <client>/photo-index/:
//        index.html   one self-contained page: projects, best picks, before and after pairs, every photo with filters
//                     (service, room, stage, quality, shape), a Pick button and a Picks view
//        photos.csv   one row per photo with every tag, for a spreadsheet
//        photos/      copies of the usable photos named by what they show (kitchen-01.jpg, kitchen-01-before-1.jpg,
//                     bathroom-detail-02.jpg), so a pick is easy to find; site-grab/ keeps the originals untouched
//
// The tags (same fields as the photo index built for the first client, from Drive folders):
//   project   which project the photo belongs to (an id from "projects"; "site" for photos tied to no project)
//   room      what it shows, in plain words: Kitchen, Bathroom, Exterior front, Team, Office... one word set per site
//   stage     after | before | during | before/after (one image the client already made showing both) | other
//   quality   hero (could open a page) | usable | detail (close-up) | skip (with a reason: stock, blurry, too dark,
//             watermark, someone else's work, duplicate, text baked in, too small for its use)
//   services  which of the client's services it can illustrate (names from "services")
//   desc      one plain sentence of what is in the photo, for search and as an alt text draft
//   pair      for a before photo: the number of the after photo of the same room and angle
// Each project also gets a hero (photo number), best (6 to 10 photo numbers, hero first) and an area.
//
// Client photos are private: run this on a client folder (project files or the clients repo), never inside this
// public repository.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './browser.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const STAGES = ['after', 'before', 'during', 'before/after', 'other'];
export const QUALITIES = ['hero', 'usable', 'detail', 'skip'];

// photos.csv from grab-site: every cell quoted, "" for a quote inside.
export function readCsv(file) {
  const text = fs.readFileSync(file, 'utf8');
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

// The blank tags file grab-site writes: one entry per photo, with what the grab already knows as hints.
export function blankTags(photos, name) {
  return {
    business: name || '',
    services: [],
    projects: [{ id: 'site', name: 'Photos on the site', area: '', services: [], hero: null, best: [], notes: '' }],
    photos: Object.fromEntries(photos.map((p) => [String(p.n ?? p.number), {
      project: 'site', room: '', stage: 'after', quality: '', reason: '', services: [], desc: '', pair: null,
      hint: { alt: p.alt || '', pages: Array.isArray(p.pages) ? p.pages.join(' ') : p.pages || '', flags: Array.isArray(p.flags) ? p.flags.join('; ') : p.flags || '' },
    }])),
  };
}

function check(tags, photos) {
  const errs = [], warns = [];
  const nums = new Set(photos.map((p) => p.number));
  const projects = new Map((tags.projects || []).map((p) => [p.id, p]));
  const services = new Set(tags.services || []);
  if (!services.size) errs.push('"services" is empty: list the client\'s own services, as their site names them');
  for (const n of nums) if (!tags.photos?.[n]) errs.push(`#${n}: no entry`);
  for (const [n, t] of Object.entries(tags.photos || {})) {
    if (!nums.has(n)) { errs.push(`#${n}: not in photos.csv`); continue; }
    if (!projects.has(t.project)) errs.push(`#${n}: project "${t.project}" is not in "projects"`);
    if (!t.room) errs.push(`#${n}: no room`);
    if (!STAGES.includes(t.stage)) errs.push(`#${n}: stage "${t.stage}" is not one of ${STAGES.join(', ')}`);
    if (!QUALITIES.includes(t.quality)) errs.push(`#${n}: quality "${t.quality}" is not one of ${QUALITIES.join(', ')}`);
    if (t.quality === 'skip' && !t.reason) errs.push(`#${n}: skipped with no reason`);
    if (!t.desc) errs.push(`#${n}: no description`);
    for (const s of t.services || []) if (!services.has(s)) errs.push(`#${n}: service "${s}" is not in "services"`);
    if (t.pair != null) {
      const a = tags.photos[String(t.pair)];
      if (t.stage !== 'before') errs.push(`#${n}: only a before photo has a pair`);
      else if (!a) errs.push(`#${n}: pair #${t.pair} does not exist`);
      else if (a.stage !== 'after') errs.push(`#${n}: pair #${t.pair} is not an after photo`);
    }
    if (t.hint?.flags && t.quality !== 'skip') warns.push(`#${n} is flagged (${t.hint.flags}) but not skipped: confirm with the client before using it`);
  }
  for (const p of projects.values()) {
    const own = Object.entries(tags.photos || {}).filter(([, t]) => t.project === p.id);
    if (!own.length) { warns.push(`project "${p.id}" has no photos`); continue; }
    for (const id of [p.hero, ...(p.best || [])].filter((x) => x != null)) {
      const t = tags.photos[String(id)];
      if (!t) errs.push(`project "${p.id}": hero or best #${id} does not exist`);
      else if (t.project !== p.id) errs.push(`project "${p.id}": hero or best #${id} belongs to "${t.project}"`);
      else if (t.quality === 'skip') errs.push(`project "${p.id}": hero or best #${id} is skipped`);
    }
    if (p.hero == null && own.some(([, t]) => t.quality !== 'skip')) warns.push(`project "${p.id}" has no hero`);
  }
  return { errs, warns };
}

// Small JPEG copies for the page, drawn by the browser so no image library is needed.
// A big site would push the page past the 16 MiB an artifact page can hold, so thumbnails shrink as the count grows.
async function thumbs(files) {
  const big = files.length > 500, side = big ? 280 : 480, q = big ? 0.56 : 0.78;
  const browser = await launch();
  const out = {};
  try {
    const page = await (await browser.newContext()).newPage();
    await page.goto('about:blank');
    for (let i = 0; i < files.length; i += 4) {
      const part = files.slice(i, i + 4);
      const res = await page.evaluate(async (items) => Promise.all(items.map((it) => new Promise((done) => {
        const im = new Image();
        im.onload = () => {
          const s = Math.min(1, it.side / Math.max(im.naturalWidth, im.naturalHeight));
          const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); done([it.k, c.toDataURL('image/jpeg', it.q)]);
        };
        im.onerror = () => done([it.k, null]);
        im.src = it.src;
      }))), part.map((f) => ({ k: f.k, side, q, src: 'data:' + f.mime + ';base64,' + fs.readFileSync(f.path).toString('base64') })));
      for (const [k, v] of res) out[k] = v;
    }
  } finally { await browser.close(); }
  return out;
}

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'photo';
const MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif' };

async function main() {
  const args = process.argv.slice(2);
  const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
  const root = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--name');
  if (!root) { console.error('Usage: node tools/photo-index.mjs <client folder> [--name "Business name"]'); process.exit(2); }
  const GRAB = path.join(root, 'site-grab');
  const OUT = path.join(root, 'photo-index');
  const TAGS = path.join(GRAB, 'tags.json');
  if (!fs.existsSync(path.join(GRAB, 'photos.csv'))) { console.error(`No site grab in ${GRAB}: run tools/grab-site.mjs first.`); process.exit(2); }
  const photos = readCsv(path.join(GRAB, 'photos.csv'));
  if (!fs.existsSync(TAGS)) {
    fs.writeFileSync(TAGS, JSON.stringify(blankTags(photos.map((p) => ({ n: p.number, alt: p.alt, pages: p.pages, flags: p.flags })), opt('--name', '')), null, 1));
    console.log(`Wrote a blank ${TAGS}. Tag every photo from the contact sheets, then run this again.`);
    process.exit(1);
  }
  const tags = JSON.parse(fs.readFileSync(TAGS, 'utf8'));
  const { errs, warns } = check(tags, photos);
  if (errs.length) {
    console.error(`${errs.length} problem${errs.length > 1 ? 's' : ''} in tags.json, nothing built:\n` + errs.slice(0, 80).map((e) => '  ' + e).join('\n'));
    process.exit(1);
  }

  // Named copies: usable after photos by room, their befores beside them, client-made before/afters.
  const byNum = new Map(photos.map((p) => [p.number, p]));
  const T = tags.photos;
  const ext = (p) => p.file.split('.').pop().toLowerCase();
  const names = {}, count = {};
  const qo = { hero: 0, usable: 1, detail: 2 };
  // One folder per project when there is more than one, as in the first client's index (photos/<project>/kitchen-01.jpg).
  const withPhotos = new Set(Object.values(T).map((t) => t.project));
  const dir = (t) => (withPhotos.size > 1 ? `${slug(t.project)}/` : '');
  const take = (k) => { count[k] = (count[k] || 0) + 1; return `${k}-${String(count[k]).padStart(2, '0')}`; };
  Object.entries(T).filter(([, t]) => t.stage === 'after' && t.quality in qo)
    .sort(([a, x], [b, y]) => x.room.localeCompare(y.room) || qo[x.quality] - qo[y.quality] || a - b)
    .forEach(([n, t]) => { names[n] = take(dir(t) + slug(t.room) + (t.quality === 'detail' ? '-detail' : '')); });
  const befores = {};
  for (const [n, t] of Object.entries(T)) if (t.pair != null) (befores[t.pair] ??= []).push(Number(n));
  for (const [a, list] of Object.entries(befores)) if (names[a]) list.filter((b) => T[b].quality !== 'skip').forEach((b, j) => { names[b] = `${names[a]}-before-${j + 1}`; });
  Object.entries(T).filter(([, t]) => ['before/after', 'during'].includes(t.stage) && t.quality !== 'skip')
    .forEach(([n, t]) => { names[n] = take(`${dir(t)}${t.stage === 'during' ? 'during' : 'before-after'}-${slug(t.room)}`); });

  fs.rmSync(path.join(OUT, 'photos'), { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'photos'), { recursive: true });
  for (const [n, nm] of Object.entries(names)) {
    const p = byNum.get(n); names[n] = `${nm}.${ext(p)}`;
    fs.mkdirSync(path.dirname(path.join(OUT, 'photos', names[n])), { recursive: true });
    fs.copyFileSync(path.join(GRAB, p.file), path.join(OUT, 'photos', names[n]));
  }

  console.log(`Drawing ${photos.length} thumbnails...`);
  const img = await thumbs(photos.map((p) => ({ k: p.number, path: path.join(GRAB, p.file), mime: MIME[ext(p)] || 'image/jpeg' })));

  const orient = (w, h) => (w > h * 1.05 ? 'landscape' : h > w * 1.05 ? 'portrait' : 'square');
  const projects = tags.projects.map((pr) => {
    const rows = Object.entries(T).filter(([, t]) => t.project === pr.id).map(([n, t]) => {
      const p = byNum.get(n);
      return {
        id: Number(n), file: p.file, web: names[n] || '', w: Number(p.width), h: Number(p.height), orient: orient(Number(p.width), Number(p.height)),
        room: t.room, stage: t.stage, quality: t.quality, reason: t.reason || '', services: t.services || [], desc: t.desc,
        pair: t.pair ?? null, befores: befores[n] || null, pages: p.pages, alt: p.alt, flags: p.flags, img: img[n] || null,
      };
    }).sort((a, b) => a.id - b.id);
    const best = (pr.best || []).map(Number);
    const hero = pr.hero != null ? Number(pr.hero) : best[0] ?? rows.find((r) => r.quality !== 'skip')?.id ?? rows[0]?.id;
    const services = pr.services?.length ? pr.services : [...new Set(rows.flatMap((r) => r.services))];
    return { slug: slug(pr.id), project: pr.name || pr.id, public: pr.name || pr.id, meta: { area: pr.area || '', notes: pr.notes || '', hero, best, project_services: services }, rows };
  }).filter((p) => p.rows.length);

  const business = tags.business || opt('--name', '') || 'Client';
  const data = { business, services: tags.services, made: new Date().toISOString().slice(0, 10), projects };
  const page = fs.readFileSync(path.join(HERE, 'photo-index.html'), 'utf8')
    .replace('<title>Photo index</title>', `<title>${business.replace(/[<&]/g, '')} photo index</title>`)
    .replace('/*DATA*/null', () => JSON.stringify(data).replace(/</g, '\\u003c'));
  fs.writeFileSync(path.join(OUT, 'index.html'), page);

  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = 'number,named copy,original,project,room,stage,quality,why skipped,services,description,after photo,before photos,shape,width,height,pages,flags';
  const lines = projects.flatMap((p) => p.rows.map((r) => [r.id, r.web && `photos/${r.web}`, `site-grab/${r.file}`, p.public, r.room, r.stage, r.quality, r.reason,
    r.services.join('; '), r.desc, r.pair ?? '', (r.befores || []).join(' '), r.orient, r.w, r.h, r.pages, r.flags].map(cell).join(',')));
  fs.writeFileSync(path.join(OUT, 'photos.csv'), [head, ...lines].join('\n') + '\n');

  const all = projects.flatMap((p) => p.rows);
  const c = (f) => all.filter(f).length;
  console.log(`done: ${projects.length} project${projects.length > 1 ? 's' : ''}, ${all.length} photos (${c((r) => r.quality === 'hero')} hero, ${c((r) => r.quality === 'usable')} usable, ${c((r) => r.quality === 'detail')} detail, ${c((r) => r.quality === 'skip')} skipped), ${c((r) => r.befores)} before and after pairs, ${Object.keys(names).length} named copies`);
  console.log(`page: ${path.join(OUT, 'index.html')} (${Math.round(fs.statSync(path.join(OUT, 'index.html')).size / 1024)} KB)`);
  if (warns.length) console.log(`\n${warns.length} to look at:\n` + warns.map((w) => '  ' + w).join('\n'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
