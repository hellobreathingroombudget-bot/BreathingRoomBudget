# Cozy photo day (Canva, AI photos)

One carousel a week is a "cozy photo" post: warm, faceless lifestyle photos (hands, mugs, a notebook, a sweater sleeve, a kitchen table) with a cream text card on each slide. Bob approved this look on Dec 9, 2026 from the test post in `carousels/examples/cozy-photo/` ("$47 a month. Gone. On 4 apps nobody opened."; Canva design DAHdNyzln1g).

`rotation.js` marks the day as `"style": "cozy"`. It is the only look built in Canva; every other day uses the repo renderer.

## Rules (no exceptions)
- Faceless and anonymous: hands, arms in sweaters, objects. No faces, no reflections of faces, no people who could be identified.
- Photos: first choice is free Pixabay stock (`node tools/stock/pixabay.js search photo "cozy notebook coffee"`, then `get photo <id> <path> --size 1080x1440`), upload them into Canva with upload-asset-from-url (raw GitHub URL) and use them as page backgrounds. Canva AI photos are the fallback when Canva credits are available. Either way they must look like ordinary home photos, not glossy ads.
- **No real brand or app logos anywhere**: phone screens, mugs, books, packaging. Phone screens show generic made-up app tiles or blank/blurred screens. If a slide shows a real logo (Netflix, Spotify, Disney+, Prime, Apple, Starbucks...), replace that image before it ships. The test post had this problem on slides 1 and 2; don't repeat it.
- No legible fake words on props that read oddly ("A CALMER BRIGHTER YOU" mugs are OK; garbled AI text is not). If AI text on a prop is garbled, regenerate or crop it out.
- Numbers come from the example family in `carousels/household.md`, labelled as an example ("Example family math · a sample family of 4"). Line items must add up exactly to the total shown.
- Brand colors: cream card #FAF6EE, dark green text #2A3232, sage #8A9A6E accents, terracotta #E0815F sparingly. Big bold sans for numbers, plain sans for body.
- 4 to 6 slides, 1080x1440 (Instagram portrait 3:4). Slide 1 is a number-led hook; last slide is the CTA (save/send/follow per the CTA rule).

## How to build it
1. Write the post first (hook, slide text, caption) like any other day.
2. Canva `create-design` with a brief like this (fill in the slide text exactly):
   > 5-page Instagram portrait carousel (1080x1440). Cozy, warm, faceless lifestyle photography as full-bleed backgrounds: hands only, knit sweater sleeves, ceramic mugs, plants, a wooden table, soft morning light. No faces. No real brand or app logos anywhere; phone screens show generic made-up app icons. Each page has a rounded cream (#FAF6EE) text card with dark green (#2A3232) bold sans text and sage (#8A9A6E) accents. Page 1: "...". Page 2: ... Page 5: "...".
   Save it in the "Breathing Room Budget" Canva folder (https://www.canva.com/folder/FAHZwGBzGrY) and title it `cozy YYYY-MM-DD <topic>`.
3. Read every page (`read-design` thumbnails) and check: text matches the copy word for word, totals add up, no faces, no real logos, no garbled prop text, hands that look physically right (count fingers; both hands on a mug must both show palms or both show backs, never one of each; thumbs on the correct side), text card doesn't cover the key prop. Fix with `edit-design` (swap the image, move the card) or regenerate the page.
4. Export PNG 1080x1440, download every page with curl, put them in order as `week-YYYY-MM-DD/day-NN/slide-01.png ...`, and write `manifest.json` with `"style": "cozy"`, `"renderer": "canva"`, the `canva_design_id`, and the usual `slides` list (file, post_position, canva_page, role). Make a contact sheet and look at it once more.
5. CSV row: `canva_link` and `canva_design_id` filled, `repo_folder` = `week-YYYY-MM-DD/day-NN`. Because the PNGs are already in the repo, the scheduler skips its own Canva export.

## If Canva fails
If the design job fails, the photos can't be fixed after two tries, or the export download is blocked (export-download.canva.com must be allowed in the cloud environment), don't ship a weak cozy post: make that day a `plain` one-liner with the repo renderer instead, and say so in the run summary.

## Good topics for this look
Small, homey, "kitchen table" money moments: subscriptions nobody uses, the grocery receipt, the Sunday reset, the holiday list, the coffee math, the jar for the first $1,000. Keep it calm, never fear-based.
