# English.Cheap MVP — AI English Coach

A lean web MVP for `english.cheap`: landing page + AI text correction coach + login + free daily limit + Stripe subscription checkout.

## Stack

- Next.js App Router
- OpenAI API
- Supabase Auth + database
- Stripe Checkout
- Vercel deployment

## What works in V1

- Landing page
- Web AI coach chat
- English correction prompt
- Supabase magic-link login
- Free limit for logged-in users: 5 corrections/day
- Stripe Checkout route for Pro subscription

## What is intentionally not included yet

- Voice correction
- Full Stripe webhook subscription sync
- Admin dashboard
- Complex LMS/content modules

## Setup steps

### 1. Install

```bash
npm install
```

### 2. Create `.env.local`

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Required:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PRICE_ID=your_stripe_subscription_price_id
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Supabase

In Supabase SQL Editor, run:

```bash
supabase/schema.sql
```

Enable email magic link auth in Supabase Auth settings.

### 4. Stripe

Create a product:

- Name: English.Cheap Pro
- Price: $4.99/month

Copy the recurring price ID into `STRIPE_PRICE_ID`.

### 5. Run locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Deployment

Deploy to Vercel:

1. Push project to GitHub
2. Import into Vercel
3. Add environment variables
4. Set `NEXT_PUBLIC_SITE_URL=https://english.cheap`
5. Point domain DNS to Vercel

## Next technical tasks

1. Add Stripe webhook to mark `profiles.is_pro = true` after payment.
2. Add voice input using browser audio + OpenAI transcription.
3. Add mode selector: General / Job Interview / Business / Travel.
4. Add admin table: users, messages/day, paid status.

## Founder note

This MVP is designed to validate demand fast. Do not add more features before testing:

- 100 free users
- 20 daily active users
- 5 paying users
