# Mind the Gap — PM Interview Prep

A PWA + web app for aspiring Product Managers. Practice interviews, case studies, read curated blogs, watch learning videos, and get AI-scored feedback.

---

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Auth + DB**: Supabase
- **Payments**: Stripe
- **AI Scoring**: Anthropic Claude
- **PWA**: @ducanh2912/next-pwa + Workbox
- **Push Notifications**: web-push (VAPID)
- **Hosting**: Vercel

---

## Deploy to Vercel (step by step)

### 1. Push to GitHub

```bash
cd mind-the-gap
git init
git add .
git commit -m "Initial commit"
# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/mind-the-gap.git
git push -u origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Framework will auto-detect as **Next.js**
4. Click **Deploy** — it'll fail (no env vars yet), that's fine

### 3. Add environment variables

In Vercel → Project → **Settings → Environment Variables**, add all of these:

#### Required (app won't work without these)
| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `NEXT_PUBLIC_APP_URL` | Your Vercel URL e.g. `https://mind-the-gap.vercel.app` |

#### For payments (Stripe)
| Variable | Where to get it |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API Keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → Developers → API Keys |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Webhooks → Signing secret |
| `STRIPE_PRO_MONTHLY_PRICE_ID` | Stripe Dashboard → Products |
| `STRIPE_PRO_YEARLY_PRICE_ID` | Stripe Dashboard → Products |

#### For push notifications
```bash
# Run this locally to generate VAPID keys (one time only)
npx web-push generate-vapid-keys
```

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | From the command above |
| `VAPID_PRIVATE_KEY` | From the command above |
| `ADMIN_SECRET` | Any random string (use a password manager) |
| `NEXT_PUBLIC_ADMIN_EMAIL` | Your email |

### 4. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste and run `supabase-schema.sql`
3. Go to **Authentication → Providers → Google** → enable it
4. Add OAuth credentials from [Google Cloud Console](https://console.cloud.google.com):
   - Authorized redirect URI: `https://YOUR_PROJECT.supabase.co/auth/v1/callback`

### 5. Set up Stripe webhook

1. Stripe Dashboard → **Webhooks → Add endpoint**
2. URL: `https://YOUR_VERCEL_URL/api/stripe/webhook`
3. Events to listen for:
   - `checkout.session.completed`
   - `customer.subscription.deleted`
4. Copy the **Signing secret** → paste as `STRIPE_WEBHOOK_SECRET` in Vercel

### 6. Redeploy

In Vercel → **Deployments → Redeploy** (or just push any commit)

---

## Run locally

```bash
cp .env.local.example .env.local
# Fill in at minimum: SUPABASE_URL, SUPABASE_ANON_KEY, ANTHROPIC_API_KEY

npm install
npm run dev
# Open http://localhost:3000
```

---

## Project structure

```
src/
  app/
    page.tsx              # Home
    questions/            # Interview Q&A
    cases/                # Case studies
    practice/             # AI practice mode
    blogs/                # Blog feed
    videos/               # YouTube embed
    pricing/              # Pricing + Stripe checkout
    bookmarks/            # Saved items
    auth/                 # Google OAuth
    admin/                # Admin panel
    api/
      practice/           # AI scoring (Anthropic)
      blogs/              # Blog data
      videos/             # Video data
      stripe/             # Checkout + webhook
      push/               # Push notifications
  components/
    layout/               # Nav, BottomNav
    sections/             # QuestionCard, CaseCard, ScoreCard
    ui/                   # FilterBar, InstallBanner, NotificationSettings
  lib/
    supabase/             # Client + server clients
    data/                 # Seed questions + cases
    hooks/                # usePWA
    utils.ts

public/
  manifest.json           # PWA manifest
  icons/                  # Full icon set (72px → 512px)
  offline/                # Offline fallback

supabase-schema.sql       # Run this in Supabase SQL Editor
vercel.json               # Vercel deployment config
.env.local.example        # All env vars documented
```

---

## Freemium limits

| Feature | Free | Pro |
|---|---|---|
| Interview questions | 10 | Unlimited |
| Case studies | 3 | Unlimited |
| AI practice attempts | 3 | Unlimited |
| Bookmarks | 5 | Unlimited |
| Blogs & Videos | Unlimited | Unlimited |
