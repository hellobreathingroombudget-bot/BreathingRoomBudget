// Pick the look for each day of a week so the feed never repeats itself.
// Usage: node carousels/engine/rotation.js <Monday YYYY-MM-DD>
// Prints JSON: carousel style + variant for day 1..7, and the background for each Mon-Fri Reel.
// Deterministic per week, so re-running gives the same answer.
const fs = require('fs');
const path = require('path');

const monday = process.argv[2];
const weekTheme = process.argv[3]; // optional clip theme for the week (cash, saving, numbers, cozy, planning)
if (!/^\d{4}-\d{2}-\d{2}$/.test(monday)) { console.error('usage: rotation.js <Monday YYYY-MM-DD> [clip theme]'); process.exit(1); }

// seeded RNG from the date
let seed = [...monday].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const photoDir = path.join(__dirname, '..', 'photos');
const photos = fs.existsSync(photoDir) ? fs.readdirSync(photoDir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort() : [];

// Week mix (creator research, Dec 7 2026; cozy photo day added Dec 10 2026, Bob approved):
// 2 notebook (main how-to look), 1 receipt, 1 text thread, 1 sticky, 1 plain one-liner (photo once Bob adds
// his own photos), 1 cozy photo day (built in Canva with AI photos, see carousels/cozy-photo.md).
// Planner is no longer a weekly slot: use it only by swapping one notebook day for a save-this checklist.
const styles = ['notebook', 'notebook', 'receipt', 'texts', 'sticky', photos.length ? 'photo' : 'plain', 'cozy'];
let days;
for (let tries = 0; tries < 500; tries++) {
  days = shuffle(styles.slice());
  if (days.every((s, i) => i === 0 || s !== days[i - 1])) break;
}
const plainVariants = shuffle(['', 'v2', 'v3']);
let b = 0;
const weekNo = Math.round((new Date(monday) - new Date('2026-12-14')) / 6048e5);
const out = { week: monday, carousels: days.map((style, i) => {
  const d = { day: i + 1, style };
  if (style === 'plain') d.variant = plainVariants[b++] || '';
  if (style === 'cozy') d.build = 'Canva (AI photos), see carousels/cozy-photo.md';
  if (style === 'photo') d.photo = 'carousels/photos/' + photos[((weekNo % photos.length) + photos.length) % photos.length];
  return d;
}) };
// Reels: 5 a week, Mon-Fri (Dec 10 2026). Backgrounds switch between hands-doing-budget photos (reels/photos/,
// best watch time so far) and the 6 brand background styles (backgrounds/, Dec 17 2026), alternating day to day
// and flipping each week. Brand backgrounds walk through all 12 (6 styles x 2 colourways) across the weeks,
// so a style never shows twice in a week and the same image only comes back every few weeks.
const BG_STYLES = ['arches', 'gingham', 'torn', 'framed', 'coins', 'watercolor'];
const brandBgs = ['a', 'b'].flatMap(v => BG_STYLES.map(st => `${st}-${v}`));
const mod = (n, m) => ((n % m) + m) % m;
const reelPhotoDir = path.join(__dirname, '..', '..', 'reels', 'photos');
const reelPhotos = fs.existsSync(reelPhotoDir) ? fs.readdirSync(reelPhotoDir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort() : [];
// Hands-on-paper AI b-roll clips (Bob, Dec 17 2026): moving footage beats a still, so the hands slots use these first.
const footageDir = path.join(__dirname, '..', '..', 'reels', 'footage');
const footage = fs.existsSync(footageDir) ? fs.readdirSync(footageDir).filter(f => /\.mp4$/i.test(f)).sort() : [];
let bi = weekNo * 4, pi = weekNo * 3;
// Clip bank (Bob, Dec 21 2026): footage slots take the least recently used clips from reels/footage/bank.js,
// so no clip repeats until the whole bank has had a turn. The picks are recorded in reels/footage/used.json.
const isBrand = i => !(footage.length || reelPhotos.length) || (i + weekNo) % 2 === 0;
const clipSlots = footage.length ? [0, 1, 2, 3, 4].filter(i => !isBrand(i)).length : 0;
const bank = clipSlots ? require('../../reels/footage/bank.js').pick(monday, clipSlots, { theme: weekTheme }) : null;
const bankPicks = bank ? bank.clips : [];
if (bank) out.clipTheme = `${bank.theme} (${bank.label})`;
let ci = 0;
// About half the Reels are 5-8 s hook clips (one line of text, lesson in the caption); the rest are full 15-20 s demos.
out.reels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => {
  const brand = isBrand(i);
  const r = { day, kind: (i + weekNo) % 2 === 0 ? 'hook-clip (5-8 s)' : 'demo (15-20 s)' };
  if (brand) Object.assign(r, { backdrop: 'brand', bg: brandBgs[mod(bi++, brandBgs.length)] });
  else if (footage.length) { const clip = bankPicks[ci++];
    // busier clips get a little more cream scrim so the text stays readable
    Object.assign(r, { backdrop: 'video', video: 'reels/footage/' + clip, scrim: /calculator|envelopes|clipboard|cash|sticky/.test(clip) ? 0.6 : 0.5 }); }
  else Object.assign(r, { backdrop: 'photo', photo: 'reels/photos/' + reelPhotos[mod(pi++, reelPhotos.length)], scrim: 0.55 });
  return r;
});
// The plain one-liner carousel day sits on a brand background too (posts size), never the same style as a Reel that week.
const usedStyles = out.reels.filter(r => r.bg).map(r => r.bg.split('-')[0]);
const freeStyles = BG_STYLES.filter(st => !usedStyles.includes(st));
out.postBg = `${freeStyles[mod(weekNo, freeStyles.length)]}-${weekNo % 2 ? 'a' : 'b'}`;
out.carousels.forEach(d => { if (d.style === 'plain') d.bg = out.postBg; });
console.log(JSON.stringify(out, null, 2));
