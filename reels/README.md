# Reels

Three Reels a week (Mon/Wed/Fri, 3:00 PM Mountain), made free with the local renderer, no credits used.

- Each Reel lives in `reels/YYYY-MM-DD/` (the post date): `spec.json` (the script and timing), `reel.mp4` (1080x1920, H.264 + AAC, ~15 to 20 s), `reel-cover.jpg` (cover frame).
- Render: `node reels/engine/render.js reels/YYYY-MM-DD/spec.json reels/YYYY-MM-DD/reel.mp4`. Needs Playwright Chromium and ffmpeg (both preinstalled in the cloud container).
- Scene types in `engine/reel.html`: `text` (big serif lines, `*terracotta*` and `~sage~` accents), `ledger` (planner card with rows and a running counter, modes `remaining` or `total` with optional `adjust`), `steps` (10-minute timer plus checklist), `cta` (free Your First $1,000 kit, link in bio).
- Backdrop: set `"backdrop"` in spec.json to `blobs` (the original look), `notebook`, `kraft`, `grid`, `blush` or `sage`. `node carousels/engine/rotation.js <Monday>` picks one per Reel so the week varies.
- Two kinds, about half each (rotation.js says which): **hook clip** = 5 to 8 s, one `text` scene with the hook over the backdrop, lesson in the caption; **demo** = 15 to 20 s (ledger, steps, cta scenes).
- Keep text inside y 250 to 1500 so the Instagram UI does not cover it.
- Music bed is a generated soft pad (no licensing). If posting natively, Bob can swap in a trending sound in the Instagram app.
- Buffer: give it the raw GitHub URL of `reel.mp4`, `metadata.instagram.type = reel`, `shouldShareToFeed = true`.
- Fonts: DM Serif Display and DM Sans (SIL Open Font License, from Google Fonts).
