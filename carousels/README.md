# Carousels (free local renderer, rotating looks)

From Week 6 (Mon Dec 14, 2026) carousels are rendered here instead of copied from one Canva template, so the feed stops looking samey. Free: Playwright Chromium only, no credits, no Canva export needed.

## Make one post
1. `node carousels/engine/rotation.js <Monday YYYY-MM-DD>` tells you the look for each day (and the backdrop for each Reel). Use it; don't pick the same look two days running. A `cozy` day is built in Canva instead of steps 2 to 3 (see `carousels/cozy-photo.md`).
2. Write `week-YYYY-MM-DD/day-NN/spec.json` (format below).
3. `node carousels/engine/render.js week-YYYY-MM-DD/day-NN/spec.json week-YYYY-MM-DD/day-NN` writes `slide-01.png ...` (1080x1440) and `manifest.json` (canva_design_id null, `renderer: carousels/engine`).
4. Fix anything the renderer warns about ("text may overflow"), then make a contact sheet and look at every slide before marking the row Ready.
5. CSV row: canva_link and canva_design_id empty, repo_folder filled. The scheduler sees the slides already in the repo and skips the Canva export.

## The looks (`style`)
| style | what it looks like | good for |
|---|---|---|
| `receipt` | paper receipt on deep sage, typewriter font, line items + TOTAL | costs that sneak up, totals, "the real bill" |
| `texts` | a phone text thread between partners | couple moments, "can we get it?", decisions |
| `sticky` | sticky notes pinned on kraft paper, handwriting | reminders, small challenges, to-dos |
| `notebook` | lined notebook page, handwriting, highlighter | the main look for step-by-step how-tos (2 a week) |
| `planner` | planner card on grid paper with checkboxes | save-this checklists only, at most once a week |
| `plain` | plain big text, no decoration. `variant`: "" white, `v2` warm off-white, `v3` black. Usually a single slide | one-liners people share |
| `plain` + `bg` | plain one-liner on a brand background (`"bg": "arches-a"` etc., see `backgrounds/README.md`). rotation.js gives the plain day one, and prints `postBg` for the week | one-liners, big numbers, short lists |
| `bold` | full-bleed color, big soft serif. Not in the weekly rotation any more (research said it reads like a tip template) | only if a post clearly needs it |
| `cozy` | cozy faceless lifestyle photos (hands, mugs, sweaters, wood table) with cream text cards. Built in Canva with AI photos, not the renderer. Recipe and rules: `carousels/cozy-photo.md` | once a week, homey money moments with a number hook |
| `photo` | a real photo with a paper card on top. Needs files in `carousels/photos/` | top priority once photos exist; most personal look |

Photos: only Bob's own pictures or properly licensed ones go in `carousels/photos/` (never scraped images, never faces of real people without consent). If the folder is empty, rotation uses a `plain` one-liner day instead.

## Weekly mix (creator research Dec 7, 2026; cozy photo day added Dec 10, 2026)
2 notebook, 1 receipt, 1 text thread, 1 sticky, 1 plain one-liner (photo once Bob's own photos exist), 1 cozy photo day (Canva, see `carousels/cozy-photo.md`). Planner is no longer a weekly slot; use it only by swapping one notebook day for a save-this checklist. `rotation.js` does this and never puts the same look on two days in a row.
- The cozy day is the only one built in Canva: render.js doesn't know `cozy`. Follow `carousels/cozy-photo.md`, export into the day folder, and fill canva_link and canva_design_id in its CSV row.
- Text thread: real-feeling couple or kid money moments. Sticky: one-liners and short lists (single image is fine).
- Write a non-breaking hyphen-free line where you can: big text may break "no-spend" at the hyphen.

## spec.json
```json
{
  "style": "receipt", "variant": "", "week": "week-2026-12-14", "day": 1, "post_date": "2026-12-14",
  "topic": "...", "shop": "THE OTHER GIFT BILL", "dateLine": "12/14  7:00 PM",
  "slides": [
    {"layout": "cover", "kicker": "small line above", "title": "The hook", "text": "optional second line"},
    {"layout": "text", "title": "optional", "text": "body"},
    {"layout": "list", "title": "...", "items": ["[x] done item", "open item"]},
    {"layout": "list", "title": "...", "rows": [["Wrapping", "$14.00"], ["TOTAL", "$67.29"]]},
    {"layout": "bignum", "num": "$20", "text": "a week, for 50 weeks."},
    {"layout": "chat", "who": "Sam", "time": "Sat 2:14 PM", "messages": [{"from": "them", "text": "can we get it?"}, {"from": "me", "text": "let's add it to the list", "big": true}], "typing": true, "note": "handwritten aside"},
    {"layout": "cta", "title": "...", "text": "...free \"Your First $1,000\" kit... bio"}
  ]
}
```
- `*word*` = highlighter / accent, `~word~` = sage underline, `\n` = line break.
- Extras: `note` (sticky: handwriting under the note; texts: aside under the thread), `scribble` {text,x,y} (bold), `scrawl` {text,x,y} (planner), `tab` (planner label), `photo` per slide (photo style).
- `rows` (receipt line items) must add up exactly to the TOTAL row. Bob will not share real finances (Dec 7): every receipt and number is clearly hypothetical, e.g. kicker or note "a sample family of 4". Never present amounts as the brand's own.
- Keep a slide to about 20 words. Big text reads in the feed; small text doesn't.

## Not robotic: rules for the copy
- Mix layouts inside a post: not every slide is "headline + sentence". Use a chat, a list, a big number, a receipt where they fit the idea.
- Write like a note to a partner, not a brand. Lowercase is fine in `texts` and `sticky`. Contractions, fragments, one dry joke.
- Name real, specific things (the tape you buy every year, the Friday takeout) instead of abstractions ("expenses", "financial goals").
- Traction first (Bob, Dec 7): most posts end on a save, share, send-to-your-partner or follow ask with a specific promise ("follow for one 10-minute money fix a week"). The free kit CTA goes on about 2 posts a week. No "Comment KIT" for now.
- Change the CTA wording every day. The destination is always the free kit in bio, but say it differently ("the list we use is in the free kit", "grab the free kit, link in bio", "free kit in bio if you want the template").
- Vary caption shape: some 2 lines, some a short story-style scenario, some a list. Not the same skeleton every day. Rotate hashtags (3 to 5, never the same set two days running).
- The account is faceless and anonymous with no founder story. Keep the brand rules: faceless, no invented personal stories or results, no stats without a source, no shame, ends with "Educational only, not financial advice."
