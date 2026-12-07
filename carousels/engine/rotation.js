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

// 6 drawn looks, plus a photo day when Bob has added photos (otherwise a second bold day in another color)
const styles = ['receipt', 'texts', 'sticky', 'notebook', 'planner', 'bold', photos.length ? 'photo' : 'bold'];
let days;
for (let tries = 0; tries < 200; tries++) {
  days = shuffle(styles.slice());
  if (days.every((s, i) => i === 0 || s !== days[i - 1])) break;
}
const boldVariants = shuffle(['', 'v2', 'v3', 'v4']);
let b = 0;
const weekNo = Math.round((new Date(monday) - new Date('2026-12-14')) / 6048e5);
const out = { week: monday, carousels: days.map((style, i) => {
  const d = { day: i + 1, style };
  if (style === 'bold') d.variant = boldVariants[b++] || '';
  if (style === 'photo') d.photo = 'carousels/photos/' + photos[((weekNo % photos.length) + photos.length) % photos.length];
  return d;
}) };
const backdrops = ['blobs', 'notebook', 'kraft', 'grid', 'blush', 'sage'];
out.reels = ['Mon', 'Wed', 'Fri'].map((day, i) => ({ day, backdrop: backdrops[(((weekNo * 3 + i) % backdrops.length) + backdrops.length) % backdrops.length] }));
console.log(JSON.stringify(out, null, 2));
