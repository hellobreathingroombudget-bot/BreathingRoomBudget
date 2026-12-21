# Pinterest

Why: budget printables are a top Pinterest search topic, and pins keep sending clicks for months, so this works without Instagram reach.

**Bob, one time (10 min):**
1. Make a free Pinterest business account with the brand email (name: Breathing Room Budget, same receipt profile picture).
2. Create 3 boards: **Budgeting for Beginners**, **Savings Challenges**, **Family Budget Ideas**.
3. In Buffer, Channels > Connect Pinterest (the free plan allows 3 channels; only Instagram is used).
4. Tell Claude it's done. The next scheduler run schedules everything in pins.csv marked "Ready to pin".

**pins.csv** = the pin queue. One row per pin: board, title (100 max), description (500 max), link, image (raw GitHub URL), source post, and the Buffer id once scheduled. Statuses: Ready to pin, Scheduled, Pinned.

**Rules for new pins (weekly content task adds 3 a week):**
- Title = what people type into Pinterest search ("how to save $1,000 in a year", "cash envelope system for beginners"), not an Instagram hook.
- Description: 1 to 3 plain sentences with 2 or 3 keywords worked in naturally, example numbers labeled as an example family.
- Link: the kit page with `?utm_source=pinterest&utm_medium=pin` for most pins; the Savings Pack or Planner page when the pin is about that tool (Etsy links once the shop is live).
- Image: a carousel slide-01 (1080x1440) or a Reel cover. Skip Christmas-only posts until next November.
- Buffer free plan caps scheduled posts at 10 across all channels, so schedule pins 1 a day, at most 3 queued at a time.
