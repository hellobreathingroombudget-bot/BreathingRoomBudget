# funnel

Drafted Dec 10, 2026 from the funnel audit (Bob approved the profile and funnel fixes). Bob pastes these in himself: Claude can't edit Instagram, Linktree, MailerLite or Gumroad. Mark each step done here when it's live.

## 1. Instagram profile

**Name line** (searchable, up to 64 characters):
`Family Budget Printables | Budgeting for Beginners`

**Bio** (150 characters max; pick one):
- A: `Budgeting for families tired of the end-of-month panic. Free $1,000 starter kit ↓ Educational only, not financial advice.`
- B: `Simple family budgets in 10 minutes a week. Example numbers, no judgment. Free $1,000 starter kit ↓ Not financial advice.`

**Profile picture:** the receipt design Bob picks (profile-picture/ in project files).

**Pinned posts (3):** 1) the best Reel so far (Dec 2, "$2,400 paycheck"), 2) a "start here" carousel that explains the free kit (next weekly build makes one), 3) the newest Sunday reset.

**Story highlights (later):** Start here · Free kit · Example family.

## 2. Linktree order

One job first, then the products. Rename the buttons:
1. **Free: Your First $1,000 starter kit** → https://your-first-1000-kit.subscribepage.io/ (make this the featured/larger button)
2. Savings Challenge Pack, 9 printable trackers ($9) → https://breathingroomco.gumroad.com/l/yggag
3. Family Budget Planner, Google Sheets + Excel ($19) → https://breathingroomco.gumroad.com/l/fpsck
4. Everything: Planner + Savings Pack ($24, saves $4) → https://breathingroomco.gumroad.com/l/fptnwi

Add `?utm_source=instagram&utm_medium=bio` to the kit link so MailerLite shows where sign-ups came from.

## 3. Kit thank-you page (MailerLite, after the sign-up form)

> **It's on the way. Check your inbox in the next 2 minutes.**
> (Not there? Look in Promotions or Spam and drag it to your inbox so the rest arrive.)
>
> **While you wait:** the kit gives you the plan. The **Savings Challenge Pack** gives you 9 printable trackers to stick on the fridge (52-week, $1,000 emergency fund, no-spend month, cash envelopes and more). $9, one time, no subscription.
> [Get the 9 trackers for $9] → https://breathingroomco.gumroad.com/l/yggag

## 4. Welcome sequence (MailerLite automation)

Trigger: joins the kit form. Exit: buys anything on Gumroad (tag them, or remove them by hand weekly until Gumroad is wired up). From name: Breathing Room Budget. Plain text style, one link per email. {$name} is MailerLite's first-name field; set a fallback of "there".

| # | Send | Job | Link |
|---|---|---|---|
| 1 | right away | Deliver the kit, set expectations | Kit download |
| 2 | day 1 | Quick win: the 10-minute Sunday reset | none (reply asked) |
| 3 | day 3 | Example family math: where $5,200 goes | Savings Pack $9 (soft) |
| 4 | day 6 | Objection: "we tried budgeting, it didn't stick" | Planner $19 |
| 5 | day 9 | Offer: bundle, the reasons, then weekly emails | Bundle $24 |

### Email 1 (right away)
**Subject:** Your First $1,000 kit is here (start tonight)
**Preview:** The 90-day plan, the tracker, and 20 places families find money
**Body:**
Hi {$name},

Here's your kit:

→ [Download Your First $1,000] (button)

Three things inside:
1. A 90-day plan. One small step a week, nothing extreme.
2. A color-in tracker. Print it and put it on the fridge where you'll see it.
3. 20 places families often find extra money, from subscriptions to the grocery list.

Start with page 1 tonight. It takes about 10 minutes.

Over the next week I'll send four short emails: one habit, some example family math, and the reason most budgets quit by February. You can unsubscribe anytime.

One question: what's the one money thing that stresses you out most right now? Just hit reply. I read every one.

Breathing Room Budget
Educational only, not financial advice.

**Alt subjects:** "Here's your kit (plus the 10-minute first step)" / "Download: Your First $1,000"

### Email 2 (day 1)
**Subject:** The 10-minute Sunday reset that saves the week
**Preview:** One number, ten minutes, done
**Body:**
Hi {$name},

Most budgets don't fail on payday. They fail on a random Thursday when a bill shows up nobody remembered.

The fix is boring and it works: ten minutes every Sunday.

1. Open your bank app. Look at one number: what's left until payday.
2. Look at next week. Any bills, birthdays, school things?
3. Move money if you need to. Pick one thing to skip if you're short.

That's it. Not a full budget. A check-in.

Try it this Sunday and tell me how it went. Reply with "done" and I'll know it worked.

Breathing Room Budget
Educational only, not financial advice.

**Alt subjects:** "Ten minutes on Sunday saves the whole week" / "The budget habit that actually sticks"

### Email 3 (day 3)
**Subject:** Where $5,200 a month actually goes
**Preview:** Example family math, line by line
**Body:**
Hi {$name},

Meet our example family. They're made up, but their numbers are realistic: two adults, two kids, $5,200 a month take-home.

Here's one of their paychecks ($2,600):
- Savings, first: $40
- Rent: $1,150
- Groceries for two weeks: $350
- Car + gas: $260
- Utilities + phone: $180
- Kid stuff: $120
- Holiday plan: $200
- Cushion: $250
- Fun money: $50

Left over: $0. Not because they spent it all, but because every dollar got a job before the week started.

Notice the first line. Savings didn't get the leftovers. It went first, even at $40.

If you want something on the fridge that keeps savings moving, the Savings Challenge Pack has 9 printable trackers: the 52-week challenge, a $1,000 emergency fund tracker, a no-spend month and more. It's $9, one time.

→ [See the 9 trackers] (button)

Breathing Room Budget
Educational only, not financial advice. Example numbers, not anyone's real finances.

**Alt subjects:** "Example family math: one paycheck" / "$2,600, every dollar with a job"

### Email 4 (day 6)
**Subject:** "We tried budgeting. It didn't stick."
**Preview:** It's probably not a willpower thing
**Body:**
Hi {$name},

If you've tried a budget before and quit, you're in good company. Here's why most of them stop working:

- Adding things up by hand gets old by week three.
- Bills sneak up because nobody sees the due dates together.
- One person runs it and the other one hears about it later.

None of that is a willpower problem. It's a setup problem.

The Family Budget Planner is the setup. It's a Google Sheet (works in Excel too) that does the math for you:
- Plan the month until "left to assign" hits $0
- A bills calendar that turns red 5 days before something's due
- A paycheck split, so each check knows what it covers
- A debt payoff planner that shows the month each debt is paid off
- Works for couples: tag who spent what, nobody gets blamed

Set it up in about 20 minutes, then 2 minutes a day. $19, no subscription.

→ [See the Family Budget Planner] (button)

Breathing Room Budget
Educational only, not financial advice.

**Alt subjects:** "Why most budgets quit by February" / "It's not a willpower problem"

### Email 5 (day 9)
**Subject:** The whole system, in one place
**Preview:** Planner + 9 trackers for $24
**Body:**
Hi {$name},

Quick one.

If you've been using the kit and want the full setup, the bundle is the Family Budget Planner plus all 9 savings trackers for $24. Bought separately, that's $28.

What's inside:
- The Planner (Google Sheets + Excel): monthly plan, bills calendar, paycheck split, debt payoff, sinking funds, annual overview
- The Savings Challenge Pack: 9 printable trackers for the fridge

One payment. No app, no subscription, yours to keep.

→ [Grab the bundle for $24] (button)

If now's not the time, no problem. From here on you'll get one short email a week: one small money move, an example family number, and nothing pushy.

Breathing Room Budget
Educational only, not financial advice.

**Alt subjects:** "Planner + 9 trackers, $24" / "Everything we use with the example family"

## 5. Comment-to-DM (after ManyChat is connected)

ManyChat free plan: 25 new contacts a month, 4 automations. Keyword **KIT** on 2 posts a week.
- Public reply (rotate these): "Sent it to your DMs!" / "Check your messages 📩" / "On its way, check your DMs."
- DM: "Here's the free Your First $1,000 kit: [kit link]. It's a 90-day plan and a tracker you can print. Want the 10-minute Sunday reset too? Reply YES."
- If they reply YES: send Email 2's three steps as a DM.
Until ManyChat is live, Bob can send the same DM by hand.

## Metrics to watch
- Kit page sign-up rate (MailerLite): aim for 25% or more of visitors.
- Welcome emails: opens 45%+, clicks 3 to 5%.
- Thank-you page $9 offer: 2 to 5% of new sign-ups buy it.
- Sales by product (Gumroad), logged weekly in metrics.csv.
