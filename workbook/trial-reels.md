# Trial Reels (Mon, Wed, Fri)

A Trial Reel is shown only to people who don't follow you yet, so it never doubles up on your feed. It's the fastest way to test hooks on strangers. Buffer schedules them (metadata.instagram.trialReelGraduationStrategy "automatic": Instagram shares it with followers if it does well). Bob can still post one from the app instead, with a trending sound.

**3 a week (Bob, Dec 21, 2026: "the normal 7 posts and then 3 trial reels Monday Wednesday and Friday").** Trial Reels post **Mon, Wed and Fri at 2:00 PM Mountain**. The Sunday scheduler schedules all 3 with the week's 7 posts. That is exactly Buffer's free-plan cap of 10 scheduled posts, so Pinterest pins only fit once a slot frees up (or if Bob upgrades Buffer).

**Where they come from:**
1. First, the rows below marked "Ready", in order (the 10 trial Reels made Dec 10). Video: `https://raw.githubusercontent.com/hellobreathingroombudget-bot/breathingroombudget/9fa546a44daa1297ab38f8fd13e6e6e865cc7531/reels/trial/<folder>/reel.mp4` (pinned commit on branch claude/project-thread-n2i3n4; don't delete that branch). Caption: workbook/trial-reels-captions.md, with "Educational only, not financial advice." before the hashtags. AI label on (Canva AI backgrounds).
2. When none is Ready, the scheduler makes **hook-test variants** of earlier Reels: copy reels/<date>/spec.json (oldest Reel not yet used as a Source) into reels/trial/v-<post date>/spec.json, write a NEW hook for the first text scene (different words and angle from the original, same hook rules: number or stop/don't/skip/never word first, 5 to 8 words, readable at frame 0), render with reels/engine/render.js and check still 0, push to main, and use the original's caption with a rewritten first line. AI label only if the original's sources column says AI-generated. Video URL: raw main URL of reels/trial/v-<date>/reel.mp4. Add a row below with its Source. Comparing a variant's reach with the original's shows which hook wins.

| Post date | Folder | Source | Status |
| --- | --- | --- | --- |
| 2026-12-21 Mon | 06-75-dollar-rule | trial set | Scheduled 6b28ed3c78db52723b9f5c87 |
| 2026-12-23 Wed | 04-surprise-bills | trial set | Scheduled 6b28ed3d30e66d73ec828921 |
| 2026-12-25 Fri | 02-broke-before-payday | trial set | Scheduled 6b28ebf57a0966409e0856be |
| next | 01-bank-app-one-eye | trial set | Ready |
| next | 07-fun-money-no-questions | trial set | Ready |
| next | 08-1000-in-90-days | trial set | Ready |
| next | 10-48-hour-cart | trial set | Ready |
| next | 09-four-categories | trial set | Ready |
| next | 03-19-dollars-a-day | trial set | Ready |
| skip | 05-subscriptions-84 | trial set | $84 doesn't match household.md |

**Where the videos are:** project files `reels/trial/` (10 Reels, captions in `reels/trial/captions.md`). Download one to your phone.

**Posting one by hand instead (about 3 minutes):**
1. Instagram app > + > Reel > pick the video.
2. Tap the music note > **Trending** tab. Pick an instrumental track with the ↗ arrow (rising) that fits a calm vibe. Turn the original audio down to 0 so only the sound plays.
3. Next > paste the caption from captions.md.
4. Advanced settings: turn on **AI label** (these backgrounds are Canva AI images).
5. Turn on **Trial** ("Share to followers later"). Post at midday.
6. After 3 days, check its views. If it beat your normal Reels (more than 10 views), share it to followers; Claude will also make more like it.

Note: I couldn't shortlist specific trending sounds for you, because Buffer's sound search needs the Facebook Login reconnect and Instagram's trending list changes daily. The Trending tab in the app is the reliable source.
