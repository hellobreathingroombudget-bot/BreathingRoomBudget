# Brand backgrounds (6 styles, Dec 17 2026)

Bob asked (Dec 17) for a set of new background images in the brand look, switched up from post to post. Six styles, each in two colourways, made free with `node backgrounds/engine/make.js` (Playwright Chromium, seeded so re-runs give the same images).

| style | look | colourway a | colourway b |
|---|---|---|---|
| `arches` | nested rainbow arches rising from two corners | terracotta / blush / sage on cream | deep green / sage on blush |
| `gingham` | soft kitchen-table gingham, cream glow in the middle | sage | terracotta |
| `torn` | torn paper strips top and bottom, a bit of washi tape | terracotta top, green bottom | green top, terracotta bottom, sand ground |
| `framed` | cream card inside a thick border, small sparkles | deep green frame | terracotta frame |
| `coins` | flat coins and dots around the edges, middle clear | cream ground | light sage ground |
| `watercolor` | watercolour blots in the corners on warm paper | terracotta + sage | sage + terracotta |

Files: `backgrounds/reel/<style>-<a|b>.jpg` (1080x1920) and `backgrounds/post/<style>-<a|b>.jpg` (1080x1440, carousel size). Brand colours only: cream #FAF6EE, terracotta #E0815F / #C9643F, sage #8A9A6E / #4F6248, deep green #3F5641, blush #F6DED2. Every style keeps the middle light and calm so the ink text (#2A3232) reads; nothing sits in the Reel text zone (y 250 to 1500).

## Use
- **Reel:** in spec.json, `"backdrop": "brand", "bg": "arches-a"`. Drawn full-bleed with no scrim and no zoom. `framed` pulls the text in off the border by itself.
- **Carousel:** style `plain` plus `"bg": "coins-a"` on the spec (or per slide). Switches to the serif headline in ink with terracotta accents, and moves the handle into the clear area.
- **Canva / by hand:** the JPGs work as a plain background image anywhere.
- **Rotation:** `node carousels/engine/rotation.js <Monday>` alternates Reels between hands photos (reels/photos/, best watch time so far) and brand backgrounds, flipping each week, and walks through all 12 brand images so one style never shows twice in a week. It also prints `postBg`, the brand background for a plain carousel that week.

To add a style: write a function in `engine/bg.html`, add its name to `BG_STYLES` in `carousels/engine/rotation.js`, rerun `make.js`.
