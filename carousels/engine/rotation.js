// Pick the look for each day of a week so the feed never repeats itself.
// Usage: node carousels/engine/rotation.js <Monday YYYY-MM-DD>
// Prints JSON: carousel style + variant for day 1..7, and a backdrop for the Mon/Wed/Fri Reels.
// Deterministic per week, so re-running gives the same answer.
const fs = require('fs');
const path = require('path');

const monday = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(monday)) { console.error('usage: rotation.js <Monday YYYY-MM-DD>'); process.exit(1); }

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
const backdrops = ['blobs', 'notebook', 'kraft', 'grid', 'blush', 'sage'];
// About half the Reels are 5-8 s hook clips (one line of text, lesson in the caption); the rest are full 15-20 s demos.
const shortPattern = weekNo % 2 === 0 ? [true, false, true] : [false, true, false];
out.reels = ['Mon', 'Wed', 'Fri'].map((day, i) => ({ day, kind: shortPattern[i] ? 'hook-clip (5-8 s)' : 'demo (15-20 s)',
  backdrop: backdrops[(((weekNo * 3 + i) % backdrops.length) + backdrops.length) % backdrops.length] }));
console.log(JSON.stringify(out, null, 2));
