#!/usr/bin/env node
// Free stock photos and video clips from Pixabay (free for commercial use, no
// attribution required, but we log credits anyway). Replaces Canva AI images
// for the hands-doing-budget-tasks backgrounds.
//
// Needs PIXABAY_API_KEY in the environment (Project settings > Cloud
// environment > Environment variables). Hosts pixabay.com and cdn.pixabay.com
// must be allowed.
//
//   node tools/stock/pixabay.js search photo "hands budget notebook" [--n 15] [--out /tmp/stock]
//   node tools/stock/pixabay.js search video "hands calculator" [--n 15] [--out /tmp/stock]
//       -> downloads previews, writes results.json and contact.jpg (numbered) to --out.
//          LOOK at contact.jpg before picking: hands only, no faces, no logos,
//          no readable real numbers or brand names.
//   node tools/stock/pixabay.js get photo <id> reels/photos/hands-x.jpg [--size 1080x1920]
//   node tools/stock/pixabay.js get video <id> reels/footage/hands-x.mp4 [--secs 8] [--start 0]
//       -> downloads, center-crops and scales to size (default 1080x1920; use
//          1080x1440 for carousel slides), video is trimmed, muted, H.264.
//          Appends a credit line to SOURCES.md next to the file.
//   node tools/stock/pixabay.js prep photo|video <local file> <dest> [--size ..] [--secs 8] [--start 0] [--credit "Pexels, <page url>"]
//       -> same crop/trim for a file Bob downloaded himself (e.g. a Pexels clip he
//          uploaded to the project). No API key needed.

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const KEY = process.env.PIXABAY_API_KEY;
const FONT = path.join(__dirname, '..', '..', 'reels', 'engine', 'fonts', 'DMSans.ttf');

function die(msg) { console.error(msg); process.exit(1); }

function args(argv) {
  const pos = []; const opt = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i];
    else pos.push(argv[i]);
  }
  return { pos, opt };
}

async function api(kind, params) {
  if (!KEY) die('PIXABAY_API_KEY is not set. Bob adds it under Project settings > Cloud environment > Environment variables; a new session picks it up.');
  const base = kind === 'video' ? 'https://pixabay.com/api/videos/' : 'https://pixabay.com/api/';
  const q = new URLSearchParams({ key: KEY, safesearch: 'true', ...params });
  const res = await fetch(`${base}?${q}`);
  const body = await res.text();
  if (!res.ok) die(`Pixabay ${res.status}: ${body.slice(0, 200)}`);
  return JSON.parse(body);
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) die(`Download failed ${res.status}: ${url}`);
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

function ff(list) { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...list], { stdio: 'inherit' }); }

function cropScale(w, h) {
  // Fill w x h: scale up to cover, then center-crop.
  return `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1`;
}

async function search(kind, query, opt) {
  const n = Math.min(Math.max(parseInt(opt.n || '15', 10), 3), 50);
  const out = opt.out || path.join(os.tmpdir(), 'stock-' + kind);
  fs.mkdirSync(out, { recursive: true });
  const params = { q: query, per_page: String(Math.max(n, 3)), order: 'popular' };
  if (kind === 'photo') Object.assign(params, { image_type: 'photo', orientation: opt.orientation || 'vertical' });
  const data = await api(kind, params);
  const hits = (data.hits || []).slice(0, n);
  if (!hits.length) die(`No results for "${query}". Try simpler words (e.g. "hands notebook", "calculator desk").`);
  const rows = [];
  for (let i = 0; i < hits.length; i++) {
    const h = hits[i];
    const thumb = path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`);
    const prev = kind === 'video' ? (h.videos.medium.thumbnail || h.videos.tiny.thumbnail) : h.webformatURL;
    await download(prev, thumb);
    // Normalise each preview to a 9:16 tile with its number.
    ff(['-i', thumb, '-vf', `${cropScale(270, 480)},drawtext=fontfile=${FONT}:text='${i + 1}':x=12:y=10:fontsize=44:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=8`, thumb + '.t.jpg']);
    rows.push(kind === 'video'
      ? { n: i + 1, id: h.id, tags: h.tags, secs: h.duration, large: `${h.videos.large.width}x${h.videos.large.height}`, page: h.pageURL, user: h.user }
      : { n: i + 1, id: h.id, tags: h.tags, size: `${h.imageWidth}x${h.imageHeight}`, page: h.pageURL, user: h.user });
  }
  const cols = Math.min(5, rows.length);
  const tiles = rows.map(r => path.join(out, `${String(r.n).padStart(2, '0')}.jpg.t.jpg`));
  const inputs = tiles.flatMap(t => ['-i', t]);
  const layout = tiles.map((_, i) => `${(i % cols) * 270}_${Math.floor(i / cols) * 480}`).join('|');
  ff([...inputs, '-filter_complex', `xstack=inputs=${tiles.length}:layout=${layout}:fill=white`, '-frames:v', '1', path.join(out, 'contact.jpg')]);
  fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ kind, query, results: rows }, null, 2));
  for (const r of rows) console.log(`${r.n}\tid ${r.id}\t${r.secs ? r.secs + 's ' + r.large : r.size}\t${r.tags}`);
  console.log(`\nContact sheet: ${path.join(out, 'contact.jpg')}  (look at it before picking)`);
}

function credit(dest, kind, h) {
  const file = path.join(path.dirname(dest), 'SOURCES.md');
  if (!fs.existsSync(file)) fs.writeFileSync(file, '# Sources\n\nStock from Pixabay (Pixabay Content License: free for commercial use, no attribution required).\n\n');
  fs.appendFileSync(file, `- ${path.basename(dest)}: Pixabay ${kind} ${h.id} by ${h.user}, ${h.pageURL}\n`);
}

function process_(kind, src, dest, opt) {
  const [w, h] = (opt.size || '1080x1920').split('x').map(Number);
  fs.mkdirSync(path.dirname(path.resolve(dest)), { recursive: true });
  if (kind === 'photo') ff(['-i', src, '-vf', cropScale(w, h), '-q:v', '2', dest]);
  else ff(['-ss', opt.start || '0', '-i', src, '-t', opt.secs || '8', '-an', '-vf', `${cropScale(w, h)},fps=30`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dest]);
  return [w, h];
}

function prep(kind, src, dest, opt) {
  if (!src || !fs.existsSync(src)) die(`No such file: ${src}`);
  if (!dest) die('Give a destination path.');
  const [w, h] = process_(kind, src, dest, opt);
  const file = path.join(path.dirname(dest), 'SOURCES.md');
  if (!fs.existsSync(file)) fs.writeFileSync(file, '# Sources\n\n');
  fs.appendFileSync(file, `- ${path.basename(dest)}: ${opt.credit || 'supplied by Bob (free stock)'}\n`);
  console.log(`Saved ${dest} (${w}x${h})`);
}

async function get(kind, id, dest, opt) {
  if (!dest) die('Give a destination path.');
  const data = await api(kind, { id: String(id) });
  const hit = (data.hits || [])[0];
  if (!hit) die(`No Pixabay ${kind} with id ${id}.`);
  fs.mkdirSync(path.dirname(path.resolve(dest)), { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pxb-'));
  if (kind === 'photo') {
    const src = path.join(tmp, 'src.jpg');
    await download(hit.largeImageURL, src);
    var [w, h] = process_(kind, src, dest, opt);
  } else {
    const v = hit.videos;
    const pick = [v.large, v.medium, v.small].find(x => x && x.url && x.width) || v.small;
    const src = path.join(tmp, 'src.mp4');
    await download(pick.url, src);
    var [w, h] = process_(kind, src, dest, opt);
  }
  credit(dest, kind, hit);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Saved ${dest} (${w}x${h}) from Pixabay ${kind} ${id} by ${hit.user}`);
}

(async () => {
  const { pos, opt } = args(process.argv.slice(2));
  const [cmd, kind, a, b] = pos;
  if (!['photo', 'video'].includes(kind)) die('Usage: pixabay.js search|get|prep photo|video ... (see top of file)');
  if (cmd === 'search') await search(kind, a, opt);
  else if (cmd === 'get') await get(kind, a, b, opt);
  else if (cmd === 'prep') prep(kind, a, b, opt);
  else die('Command must be search, get or prep.');
})().catch(e => die(e.stack || String(e)));
