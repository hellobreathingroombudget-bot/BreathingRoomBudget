// The clip bank: every .mp4 in reels/footage/ is a Reel background (Bob, Dec 21 2026).
// Weekly themes: clips are grouped in themes.json (cash, saving, numbers, cozy, planning). Each week
// gets ONE theme, so that week's Reels share a look, and the themes take turns (the one used longest
// ago goes next). Inside a theme, the least recently used clips go first, so a clip only comes back
// after the rest of its theme has had a turn.
//
// Picks are written to reels/footage/used.json per week, so re-running a week gives the same answer
// and later weeks know what was used. Commit used.json with the week's files.
//
//   node reels/footage/bank.js status                      clips per theme, never-used count, repeat window
//   node reels/footage/bank.js pick <Monday> <n> [theme]   pick n clips for that week (and record them);
//                                                          name a theme to choose it for the week's topics
//
// New clips: add them with tools/stock/pixabay.js (get / prep) and list each in a theme in themes.json
// (a clip in no theme is never picked; status warns about it). Faceless hands only, US dollars only,
// no logos, charts or crypto. Credit goes in SOURCES.md.
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const LOG = path.join(DIR, 'used.json');
const THEMES = JSON.parse(fs.readFileSync(path.join(DIR, 'themes.json'), 'utf8'));

const clips = () => fs.readdirSync(DIR).filter(f => /\.mp4$/i.test(f)).sort();
const readLog = () => (fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : {});
const themeClips = t => THEMES[t].clips.map(c => c + '.mp4').filter(c => fs.existsSync(path.join(DIR, c)));

function pick(monday, n, { theme, record = true } = {}) {
  const log = readLog();
  if (log[monday] && log[monday].clips.length >= n && (!theme || log[monday].theme === theme)) return log[monday];
  const past = Object.keys(log).filter(w => w < monday).sort();
  const lastClip = {}, lastTheme = {};
  past.forEach(w => { lastTheme[log[w].theme] = w; log[w].clips.forEach(c => { lastClip[c] = w; }); });
  let seed = [...monday].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const byAge = (items, last) => items.map(x => ({ x, w: last[x] || '0000', r: rnd() }))
    .sort((a, b) => (a.w < b.w ? -1 : a.w > b.w ? 1 : a.r - b.r)).map(o => o.x);
  if (theme && !THEMES[theme]) throw new Error(`No theme "${theme}". Themes: ${Object.keys(THEMES).join(', ')}`);
  const t = theme || byAge(Object.keys(THEMES).filter(k => themeClips(k).length), lastTheme)[0];
  const chosen = byAge(themeClips(t), lastClip).slice(0, n);
  const entry = { theme: t, label: THEMES[t].label, clips: chosen };
  if (record) { log[monday] = entry; fs.writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n'); }
  return entry;
}

function status() {
  const all = clips();
  const log = readLog();
  const used = new Set(Object.values(log).flatMap(e => e.clips));
  const inTheme = new Set(Object.keys(THEMES).flatMap(themeClips));
  console.log(`${all.length} clips in the bank, ${all.filter(c => !used.has(c)).length} never used.`);
  for (const t of Object.keys(THEMES)) console.log(`  ${t.padEnd(9)} ${String(themeClips(t).length).padStart(2)} clips  ${THEMES[t].label}: ${THEMES[t].fits}`);
  const loose = all.filter(c => !inTheme.has(c));
  if (loose.length) console.log(`Not in any theme (never picked): ${loose.join(', ')}`);
  const k = Object.keys(THEMES).length, avg = inTheme.size / k;
  console.log(`Each theme comes round every ${k} weeks; at 2-3 clip Reels a week a clip comes back after about ${Math.floor((avg / 2.5) * k)} weeks.`);
}

module.exports = { pick, clips, THEMES };

if (require.main === module) {
  const [cmd, monday, n, theme] = process.argv.slice(2);
  if (cmd === 'status') status();
  else if (cmd === 'pick' && /^\d{4}-\d{2}-\d{2}$/.test(monday || '')) console.log(JSON.stringify(pick(monday, parseInt(n || '1', 10), { theme }), null, 2));
  else { console.error('usage: bank.js status | bank.js pick <Monday YYYY-MM-DD> <n> [theme]'); process.exit(1); }
}
