// Render every brand background: 6 styles x 2 colourways, as a Reel (1080x1920) and a carousel slide (1080x1440).
// Usage: node backgrounds/engine/make.js   -> backgrounds/reel/<style>-<a|b>.jpg and backgrounds/post/<style>-<a|b>.jpg
// Free: preinstalled Playwright Chromium only. Re-running gives the same images (seeded).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sizes = { reel: [1080, 1920], post: [1080, 1440] };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'bg.html'));
  const styles = await page.evaluate(() => window.STYLES);
  for (const [kind, [W, H]] of Object.entries(sizes)) {
    fs.mkdirSync(path.join(root, kind), { recursive: true });
    for (const st of styles) for (const v of ['a', 'b']) {
      const url = await page.evaluate(([a, b, w, h]) => window.draw(a, b, w, h), [st, v, W, H]);
      fs.writeFileSync(path.join(root, kind, `${st}-${v}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
    }
  }
  await browser.close();
  console.log(`${styles.length * 2} backgrounds x 2 sizes in ${root}`);
})();
