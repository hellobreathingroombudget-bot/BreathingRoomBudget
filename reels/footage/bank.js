// The clip bank: every .mp4 in reels/footage/ is a Reel background. This picks clips so nothing
// looks repeated (Bob, Dec 21 2026): a clip is only reused after every other clip has had a turn
// (least recently used first), and a week never gets two clips of the same kind (two calculators,
// two wallets...) when it can be avoided.
//
// Picks are written to reels/footage/used.json per week, so re-running a week gives the same
// answer and later weeks know what was used. Commit used.json with the week's files.
//
//   node reels/footage/bank.js status            how many clips, how many never used, repeat window
//   node reels/footage/bank.js pick <Monday> <n> pick n clips for that week (and record them)
//
// To grow the bank: add clips with tools/stock/pixabay.js (get / prep). Faceless hands only,
// US dollars only, no logos, charts or crypto. Credit goes in SOURCES.md.
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const LOG = path.join(DIR, 'used.json');

const KINDS = [
  ['calculator', /calculator/],
  ['wallet', /wallet/],
  ['jar', /jar|coin-bank/],
  ['phone', /phone/],
  ['planner', /planner|calendar|notebook|notepad|journal|notes|pen|pencil|highlighter|clipboard|grid/],
  ['cash', /cash|dollar|bills|twenties|ten|envelope/],
];
const kindOf = f => (KINDS.find(([, re]) => re.test(f)) || ['other'])[0];

function clips() {
  return fs.readdirSync(DIR).filter(f => /\.mp4$/i.test(f)).sort();
}
function readLog() {
  return fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : {};
}

function pick(monday, n, { record = true } = {}) {
  const log = readLog();
  if (log[monday] && log[monday].length >= n) return log[monday].slice(0, n);
  const all = clips();
  if (!all.length) return [];
  // last week each clip was used (weeks before this one only)
  const last = {};
  Object.keys(log).filter(w => w < monday).sort().forEach(w => log[w].forEach(c => { last[c] = w; }));
  // seeded tie-break so the order inside "never used" changes week to week
  let seed = [...monday].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const order = all.map(c => ({ c, w: last[c] || '0000', r: rnd() }))
    .sort((a, b) => (a.w < b.w ? -1 : a.w > b.w ? 1 : a.r - b.r)).map(x => x.c);
  const out = [];
  const kinds = new Set();
  for (const c of order) { if (out.length < n && !kinds.has(kindOf(c))) { out.push(c); kinds.add(kindOf(c)); } }
  for (const c of order) { if (out.length < n && !out.includes(c)) out.push(c); }
  if (record) { log[monday] = out; fs.writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n'); }
  return out;
}

function status() {
  const all = clips();
  const log = readLog();
  const used = new Set(Object.values(log).flat());
  const perWeek = Object.values(log).length ? Object.values(log).reduce((a, w) => a + w.length, 0) / Object.values(log).length : 2.5;
  const counts = {};
  all.forEach(c => { counts[kindOf(c)] = (counts[kindOf(c)] || 0) + 1; });
  console.log(`${all.length} clips in the bank, ${all.filter(c => !used.has(c)).length} never used.`);
  console.log(`By kind: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ')}`);
  console.log(`At about ${perWeek.toFixed(1)} clip Reels a week, a clip comes back after about ${Math.floor(all.length / perWeek)} weeks.`);
}

module.exports = { pick, clips, kindOf };

if (require.main === module) {
  const [cmd, monday, n] = process.argv.slice(2);
  if (cmd === 'status') status();
  else if (cmd === 'pick' && /^\d{4}-\d{2}-\d{2}$/.test(monday || '')) console.log(pick(monday, parseInt(n || '1', 10)).join('\n'));
  else { console.error('usage: bank.js status | bank.js pick <Monday YYYY-MM-DD> <n>'); process.exit(1); }
}
