// Render a Reel spec (JSON) to a 1080x1920 MP4 with a soft generated music bed.
// Usage: node reels/engine/render.js <spec.json> <out.mp4> [--stills dir]
// Free: uses the preinstalled Chromium (Playwright) + ffmpeg. No credits.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const [specPath, outPath] = process.argv.slice(2);
const stillsIdx = process.argv.indexOf('--stills');
const stillsDir = stillsIdx > 0 ? process.argv[stillsIdx + 1] : null;
const FPS = 30;

function musicBed(seconds, file) {
  // Two soft maj7/min7 pads crossfading every 8s, low-passed, with gentle echo. Generated, so no licensing.
  const chord = (fs_) => fs_.map(f => `sin(2*PI*${f}*t)+0.35*sin(2*PI*${f * 2}*t)`).join('+');
  const a = chord([130.81, 261.63, 329.63, 392.0, 493.88]); // Cmaj7
  const b = chord([110.0, 220.0, 261.63, 329.63, 392.0]);   // Am7
  const expr = `0.045*((${a})*cos(PI*t/8)*cos(PI*t/8)+(${b})*sin(PI*t/8)*sin(PI*t/8))*(0.85+0.15*sin(2*PI*0.25*t))`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `aevalsrc=exprs=${expr}:s=44100:d=${seconds}`,
    '-af', `lowpass=f=1400,aecho=0.8:0.7:120|260:0.25|0.15,afade=t=in:d=1.2,afade=t=out:st=${Math.max(0, seconds - 1.8)}:d=1.8,volume=1.4`,
    '-ac', '2', '-c:a', 'aac', '-b:a', '160k', file]);
}

(async () => {
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'reel.html'));
  await page.evaluate(() => document.fonts.ready);
  // Video backdrop: spec.backdrop "video" + spec.video (repo-relative MP4, e.g. hands-only b-roll).
  // Frames are pulled with ffmpeg and swapped into the photo layer each frame (looped if the clip is short).
  let videoFrames = null;
  if (spec.backdrop === 'video') {
    if (!spec.video) throw new Error('backdrop "video" needs "video": a repo-relative MP4 path');
    const vabs = path.resolve(__dirname, '..', '..', spec.video);
    if (!fs.existsSync(vabs)) throw new Error('video not found: ' + vabs);
    const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'reelbg-'));
    const ss = spec.videoStart || 0;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(ss), '-i', vabs, '-an', '-vf',
      `fps=${FPS},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920`, '-q:v', '3', path.join(dir, 'f%05d.jpg')]);
    videoFrames = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort().map(f => 'file://' + path.join(dir, f));
    if (!videoFrames.length) throw new Error('no frames pulled from ' + vabs);
    spec.backdrop = 'photo'; spec.photoUrl = videoFrames[0]; spec._videoDir = dir;
    if (spec.scrim == null) spec.scrim = 0.5;
  }
  // Brand background (Dec 17 2026): "backdrop": "brand", "bg": "<style>-<a|b>" -> backgrounds/reel/<bg>.jpg,
  // drawn full-bleed with no scrim and no zoom (the designs sit at the edges and must not drift off-frame).
  if (spec.backdrop === 'brand') {
    if (!spec.bg) throw new Error('backdrop "brand" needs "bg", e.g. "arches-a" (see backgrounds/README.md)');
    const babs = path.resolve(__dirname, '..', '..', 'backgrounds', 'reel', spec.bg + '.jpg');
    if (!fs.existsSync(babs)) throw new Error('brand background not found: ' + babs + ' (run node backgrounds/engine/make.js)');
    spec.backdrop = 'photo'; spec.photoUrl = 'file://' + babs; spec.scrim = 0; spec.zoom = 0;
  }
  if (spec.backdrop === 'photo' && !spec.photoUrl) {
    if (!spec.photo) throw new Error('backdrop "photo" needs "photo": a repo-relative image path');
    const abs = path.resolve(__dirname, '..', '..', spec.photo);
    if (!fs.existsSync(abs)) throw new Error('photo not found: ' + abs);
    spec.photoUrl = 'file://' + abs;
  }
  const total = await page.evaluate((s) => window.setup(s), spec);
  if (spec.backdrop === 'photo') await page.waitForFunction(() => document.querySelector('#photo img').complete);
  await page.evaluate(() => document.fonts.ready);
  const frames = Math.round(total * FPS);

  const audio = outPath.replace(/\.mp4$/, '.m4a');
  musicBed(total, audio);

  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-profile:v', 'high', '-r', String(FPS), '-c:a', 'copy', '-shortest', '-movflags', '+faststart', outPath], { stdio: ['pipe', 'inherit', 'inherit'] });

  if (stillsDir) fs.mkdirSync(stillsDir, { recursive: true });
  const stillAt = new Set((spec.stills || []).map(s => Math.round(s * FPS)));
  const setBg = async (f) => {
    if (!videoFrames) return;
    const n = videoFrames.length, cyc = 2 * n - 2;           // ping-pong loop so there is no jump cut
    const i = n < 2 ? 0 : (f % cyc < n ? f % cyc : cyc - (f % cyc));
    await page.evaluate(async (u) => { const im = document.querySelector('#photo img'); im.src = u; await im.decode(); }, videoFrames[i]);
  };
  for (let f = 0; f < frames; f++) {
    await setBg(f);
    await page.evaluate((t) => window.renderAt(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (stillsDir && stillAt.has(f)) fs.writeFileSync(path.join(stillsDir, `still-${String(f).padStart(4, '0')}.jpg`), buf);
  }
  // cover image for Buffer/IG thumbnail
  if (spec.coverAt != null) {
    await setBg(Math.round(spec.coverAt * FPS));
    await page.evaluate((t) => window.renderAt(t), spec.coverAt);
    await page.screenshot({ path: outPath.replace(/\.mp4$/, '-cover.jpg'), type: 'jpeg', quality: 92 });
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  fs.unlinkSync(audio);
  if (spec._videoDir) fs.rmSync(spec._videoDir, { recursive: true, force: true });
  await browser.close();
  console.log(`${outPath}: ${total.toFixed(1)}s, ${frames} frames`);
})();
