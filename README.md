# 💖 Date Proposal

A cute, mobile-optimized single-page app that asks one person a very important question — and saves her answer to a database so you can see it.

Built with **Next.js 16 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Upstash Redis**.

---

## Features

- 💌 **Screen 1** — The big question with a "Yes" button and a "No" button that *dodges the cursor and finger taps* (works on both desktop and mobile).
- 📅 **Screen 2** — Custom inline calendar with pastel styling + a row of time slots.
- 🎲 **Help-me-decide** — One-tap fallback that auto-selects tomorrow at 5:00 PM and locks it in.
- ✨ **Screen 3** — Cute confirmation card with the chosen date/time, plus a heart-particle burst on "Yes" and on confirm.
- 💾 **Saves her answer** to a Redis database — you view it at `/admin?key=YOUR_PASSWORD`.
- 🖼️ **Link preview** — Custom Open Graph image generated on Vercel's edge so the text-message preview is a cute pink card.

---

## Quick start (local)

```bash
npm install
cp .env.example .env.local       # set ADMIN_PASSWORD here
npm run dev
```

Open http://localhost:3000.

For local dev you don't need Redis configured — the app degrades gracefully and the submission gets logged to your terminal. You set up Redis on Vercel during deploy.

---

## Deploying to Vercel (~5 minutes)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "💖"
git branch -M main
git remote add origin https://github.com/YOURUSER/date-proposal.git
git push -u origin main
```

(If `git@github.com:...` SSH push fails with "Permission denied", use the `https://...` URL instead — Vercel and GitHub will both prompt you to log in via your browser.)

### Step 2 — Import to Vercel

Go to https://vercel.com/new, click **Import** next to your repo. Vercel detects Next.js — no settings to change. Don't deploy yet.

### Step 3 — Add the database (the important part)

1. In your Vercel project, click the **Storage** tab.
2. Click **Create Database** → choose **Redis** → choose **Upstash** from the marketplace.
3. Pick a region close to you and accept the free plan.
4. When prompted, **connect it to this project**.
5. Vercel automatically adds `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to your project's environment variables. You don't paste anything.

### Step 4 — Add the admin password

1. In your Vercel project, go to **Settings → Environment Variables**.
2. Add a new variable:
   - Name: `ADMIN_PASSWORD`
   - Value: any password you'll remember (e.g. `cupid42`)
   - **Tick the "Sensitive" checkbox** so it can't be read back from the dashboard.
3. Save.

### Step 5 — Deploy

Click **Deploy** in Vercel. You'll get a `https://date-proposal-xxx.vercel.app` URL — that's the link you text her.

> **Optional but cute:** Buy a tiny domain like `forher.lol` or `pickadate.gift` and attach it in **Settings → Domains**.

---

## Viewing her answer

### Option A — The admin page (the cute one)

Visit:

```
https://YOUR-DEPLOYMENT.vercel.app/admin?key=YOUR_PASSWORD
```

You'll get a pink list of every submission, newest first, with timestamps and an "auto-picked 🎲" badge if she used the help-me-decide button. The latest entry is labeled as the final answer.

The page is server-rendered, so the password check happens on Vercel — it never reaches her browser even if she somehow stumbles onto `/admin`. Search engines are also told not to index it.

### Option B — The Upstash dashboard (the raw view)

1. In Vercel → **Storage** → click your Redis database.
2. Click **Open in Upstash**.
3. In the Upstash console, use the **Data Browser** tab, look at the key `proposals` — it's a Redis list, and each entry is a JSON record.

> ⚠️ The `?key=` admin URL is convenient but the password is visible in browser history and may leak through HTTP `Referer` headers if you click outside links from that page. For this use case (a personal one-off app) that's fine. Don't use this pattern for anything actually sensitive.

---

## Tweaking the copy

The text she sees lives in these files:

| What | Where |
|---|---|
| Page title and link preview text | `app/layout.js` and `app/opengraph-image.js` |
| "Will you go on a date with me?" | `components/BigQuestion.js` |
| Calendar headings / button copy | `components/DatePicker.js` |
| Confirmation screen | `components/Confirmation.js` |
| Dodgy "No" button taunts | `TAUNTS` array in `components/DodgyNoButton.js` |

The color palette lives in `tailwind.config.js` under `theme.extend.colors` — change `bloom`, `petal`, `rose`, etc. and the whole app re-themes.

The auto-chosen date/time lives in `components/DatePicker.js` inside `chooseForMe()` — currently *tomorrow at 5:00 PM*.

---

## File map

```
app/
  layout.js              # fonts, metadata, link-preview tags
  page.js                # screen state machine
  globals.css            # Tailwind + background gradient + noise overlay
  opengraph-image.js     # generates the cute link-preview PNG
  api/submit/route.js    # saves the proposal to Redis
  admin/page.js          # password-gated submissions viewer

components/
  BigQuestion.js     # Screen 1
  DodgyNoButton.js   # the evasive "No"
  DatePicker.js      # Screen 2 (calendar + time + help-me-decide)
  Confirmation.js    # Screen 3
  FloatingHearts.js  # ambient background hearts
  HeartBurst.js      # particle burst on Yes / confirm

lib/
  redis.js           # tiny Upstash client + saveProposal/listProposals
```

Good luck. 💖
