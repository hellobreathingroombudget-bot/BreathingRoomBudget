// Render a carousel spec (JSON) to slide-01.png ... slide-NN.png (1080x1440) plus manifest.json.
// Usage: node carousels/engine/render.js <spec.json> <out dir>
// Free: uses the preinstalled Chromium (Playwright). No credits, no Canva needed.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [specPath, outDir] = process.argv.slice(2);
if (!specPath || !outDir) { console.error('usage: render.js <spec.json> <out dir>'); process.exit(1); }

(async () => {
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  const specDir = path.dirname(path.resolve(specPath));
  // photo paths: relative to the repo root (e.g. carousels/photos/x.jpg) or to the spec file
  const repoRoot = path.resolve(__dirname, '..', '..');
  const abs = p => {
    if (!p || /^(file|https?):/.test(p)) return p;
    const a = [path.resolve(repoRoot, p), path.resolve(specDir, p)].find(f => fs.existsSync(f));
    if (!a) throw new Error('photo not found: ' + p);
    return 'file://' + a;
  };
  if (spec.photo) spec.photo = abs(spec.photo);
  // Brand background (Dec 17 2026): "bg": "<style>-<a|b>" -> backgrounds/post/<bg>.jpg behind a plain slide
  const bgFile = b => abs(path.join('backgrounds', 'post', b + '.jpg'));
  if (spec.bg) spec.bgUrl = bgFile(spec.bg);
  for (const s of spec.slides) if (s.bg) s.bgUrl = bgFile(s.bg);
  for (const s of spec.slides) if (s.photo) s.photo = abs(s.photo);

  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1440 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'slide.html'));
  await page.evaluate(() => document.fonts.ready);

  const slides = [];
  for (let i = 0; i < spec.slides.length; i++) {
    await page.evaluate(([s, n]) => window.renderSlide(s, n), [spec, i]);
    await page.waitForTimeout(80);
    // warn when text spills outside the slide's safe area
    const overflow = await page.evaluate(() => {
      const bad = [];
      document.querySelectorAll('#slide h1,#slide p,#slide li,#slide .b,#slide .big,#slide .row').forEach(e => {
        const r = e.getBoundingClientRect();
        if (r.bottom > 1330 || r.right > 1040 || r.top < 30) bad.push(e.textContent.slice(0, 40));
      });
      document.querySelectorAll('#slide .note,#slide .paper,#slide .card').forEach(e => {
        if (e.scrollHeight > e.clientHeight + 4) bad.push('box overflow: ' + e.className);
      });
      return bad;
    });
    if (overflow.length) console.warn(`slide ${i + 1}: text may overflow ->`, overflow.join(' | '));
    const file = `slide-${String(i + 1).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, file), clip: { x: 0, y: 0, width: 1080, height: 1440 } });
    const role = i === 0 ? 'cover' : (spec.slides[i].layout === 'cta' ? 'cta' : 'body');
    slides.push({ file, post_position: i + 1, role, layout: spec.slides[i].layout });
  }
  await browser.close();

  const manifest = {
    week: spec.week || null, day: spec.day || null, post_date: spec.post_date || null,
    topic: spec.topic || null, style: spec.style, variant: spec.variant || null,
    renderer: 'carousels/engine', canva_design_id: null, slides,
  };
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`${outDir}: ${slides.length} slides, style ${spec.style}`);
})();
