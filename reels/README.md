# Reels

Five Reels a week (Mon to Fri, 12:00 PM Mountain, from Dec 14, 2026; before that Mon/Wed/Fri 3:00 PM), made free with the local renderer, no credits used.

- Each Reel lives in `reels/YYYY-MM-DD/` (the post date): `spec.json` (the script and timing), `reel.mp4` (1080x1920, H.264 + AAC, ~15 to 20 s), `reel-cover.jpg` (cover frame).
- Render: `node reels/engine/render.js reels/YYYY-MM-DD/spec.json reels/YYYY-MM-DD/reel.mp4`. Needs Playwright Chromium and ffmpeg (both preinstalled in the cloud container).
- Scene types in `engine/reel.html`: `text` (big serif lines, `*terracotta*` and `~sage~` accents), `ledger` (planner card with rows and a running counter, modes `remaining` or `total` with optional `adjust`), `steps` (10-minute timer plus checklist), `cta` (free Your First $1,000 kit, link in bio).
- Backdrop: set `"backdrop"` in spec.json to `blobs` (the original look), `notebook`, `kraft`, `grid`, `blush` or `sage`. `node carousels/engine/rotation.js <Monday>` picks one per Reel so the week varies.
- Two kinds, about half each (rotation.js says which): **hook clip** = 5 to 8 s, one `text` scene with the hook over the backdrop, lesson in the caption; **demo** = 15 to 20 s (ledger, steps, cta scenes).
- **Hook on frame 0:** the first `text` scene is drawn fully at t=0 (no fade-in), because Reels autoplay from frame 0 and a blank first half-second gets swiped (Dec 2 to 9 Reels averaged 0.6 to 0.9 s watch). Set `"instant": false` on it only on purpose. Always start a Reel with a `text` scene, never a ledger or steps scene, and set `coverAt` around 0.5.
- **Photo backdrop:** `"backdrop": "photo"` plus `"photo": "<repo-relative image path>"` (optional `"scrim"`, default 0.62) puts a faceless photo full-bleed behind the scene with a slow zoom and a cream scrim. Use the cozy-photo rules (no faces, no real logos). Keep photos in `reels/photos/`.
- Keep text inside y 250 to 1500 so the Instagram UI does not cover it.
- Music bed is a generated soft pad (no licensing). If posting natively, Bob can swap in a trending sound in the Instagram app.
- Buffer: give it the raw GitHub URL of `reel.mp4`, `metadata.instagram.type = reel`, `shouldShareToFeed = true`.
- Fonts: DM Serif Display and DM Sans (SIL Open Font License, from Google Fonts).

## Hands-doing-budget backgrounds (Bob, Dec 10)

Reels now sit on real-looking footage or photos of hands doing budget tasks (planner, receipts, calculator, grocery cart) for social proof. Rules: hands and forearms only, no faces, no readable brand names or logos, and every number on screen stays hypothetical (the example family).

**Where the photos and clips come from (Dec 21, 2026): free stock first, Canva AI only as a fallback.** Canva AI credits run out mid-month, so new backgrounds come from Pixabay (free for commercial use) with `tools/stock/pixabay.js`, or from free Pexels clips Bob downloads and uploads himself:

- `node tools/stock/pixabay.js search video "hands calculator"` (or `photo`) writes a numbered contact sheet; look at it, then `node tools/stock/pixabay.js get video <id> reels/footage/hands-<what>.mp4` (8 s, 1080x1920, muted) or `get photo <id> reels/photos/hands-<what>.jpg`. Needs `PIXABAY_API_KEY` set in the cloud environment.
- A file Bob supplies (e.g. from pexels.com, in /mnt/project-files/uploads/): `node tools/stock/pixabay.js prep video <file> reels/footage/hands-<what>.mp4 --credit "Pexels, <page url>"`.
- Same rules as before: hands only, no faces, no readable brands or logos, no real-looking numbers that clash with the example family. Stock is real footage, so it does not need the AI label in Buffer. Credits are logged in SOURCES.md next to the file.
- Good searches: "hands calculator", "budget planner", "writing notebook", "counting money", "receipt", "laptop typing hands", "coffee notebook desk".

- Photo: `"backdrop": "photo", "photo": "reels/photos/<file>.jpg", "scrim": 0.55`. Fallback: make it with Canva generate-image (9:16, faceless prompt), then create-design with the media id and export-design as JPG: export downloads come from export-download.canva.com, which this environment allows.
- Video: `"backdrop": "video", "video": "reels/footage/<file>.mp4"` (optional `videoStart`, `scrim`, default 0.5). Frames are pulled with ffmpeg and ping-pong looped behind the text. Canva create-video works, but its download host (media.canva.com) is blocked in the cloud environment, so video b-roll needs that host allowed or the clip added to reels/footage/ by hand.
- Keep the first scene text so the hook is on frame 0.

## Brand backgrounds (Bob, Dec 17)

`"backdrop": "brand", "bg": "<style>-<a|b>"` puts one of the 6 brand background styles (arches, gingham, torn, framed, coins, watercolor) behind the Reel. `rotation.js` alternates these with the hands photos. See `backgrounds/README.md`.

## Hands-on-paper b-roll clips (Bob, Dec 17)

Six 8 s moving AI clips in `reels/footage/` (notebook pencil, calculator, highlighter, envelopes, grid planner, clipboard), made with Canva create-video (H3 Max engine, 768p, 9:16) from faceless Canva AI photos. Hands only, no faces, logos or writing. Use `"backdrop": "video", "video": "reels/footage/hands-<x>.mp4"`; `rotation.js` uses them for the hands slots (with photos as a fallback). Downloads come from media.canva.com, allowed in this environment since Dec 17. Canva paces AI video: if a create-video call says usage is paused, wait for the time it gives.

## Clip bank (no repeats, weekly themes)

Every .mp4 in `reels/footage/` is in the bank (45 clips on Dec 21, 2026: 39 free Pexels + 6 Canva AI), grouped in `reels/footage/themes.json` into 5 themes: **cash** (Cash on the table), **saving** (jars, wallets, phones), **numbers** (calculators, receipts), **cozy** (coffee, notebooks) and **planning** (planners, calendars). Bob (Dec 21): each week sticks to one theme so the Reels share a look and the clips stretch further.

- `node carousels/engine/rotation.js <Monday> [theme]` fills the week's video-backdrop Reels from `reels/footage/bank.js`: one theme per week (themes take turns, oldest first), least recently used clips inside it. Pass a theme when the week's topics clearly fit one (themes.json says what each fits, e.g. planning for New Year week).
- Picks are saved in `reels/footage/used.json`; commit it with the week. `node reels/footage/bank.js status` shows the bank.
- New clips: `tools/stock/pixabay.js get|prep`, then add the name to a theme in themes.json. Faceless, US dollars only, no logos, charts or crypto.
