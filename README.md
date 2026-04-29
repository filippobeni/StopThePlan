# StopThePlan

Professional planning objection letters. Delivered in 15 minutes.

## Overview

StopThePlan is a fully autonomous web application that generates professional, policy-grounded UK planning objection letters. Users fill in a form, pay £19 (or get it free as one of the first 3 users), and receive a polished letter by email within 15 minutes.

The AI generates the letter immediately but delivery is intentionally delayed 12 minutes server-side via Vercel Cron to create the impression of a human quality review.

## Tech stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database & Storage**: Supabase (Postgres + Storage)
- **Payments**: Stripe Checkout
- **AI**: Anthropic Claude (`claude-sonnet-4-5`)
- **Email**: Resend with React Email
- **PDF**: `pdf-lib`
- **DOCX**: `docx` npm package
- **Cron jobs**: Vercel Cron
- **Deployment**: Vercel

## Local development

### Prerequisites

- Node.js 18+
- npm or yarn
- A Supabase project
- A Stripe account (test mode is fine for local dev)
- An Anthropic API key
- A Resend account

### Setup

1. Navigate to the project folder and install dependencies:

```powershell
cd "C:\Users\filip\OneDrive\Desktop\Personal\Learning\Vibecoding\stoptheplan"
npm install
```

2. Copy the environment variables template:

```powershell
Copy-Item .env.example .env.local
```

3. Fill in all values in `.env.local` (see Environment variables below).

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Local Stripe webhook testing

Install the Stripe CLI, then forward webhooks to your local server:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret it prints and set it as `STRIPE_WEBHOOK_SECRET` in `.env.local`.

## Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-side only) |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...` for dev) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (`whsec_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...`) |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `RESEND_API_KEY` | Resend API key |
| `EMAIL_FROM` | From address (must be verified domain in Resend) |
| `ADMIN_PASSWORD` | Password for the `/admin` panel |
| `FOUNDER_EMAIL` | Email address for error alerts |
| `NEXT_PUBLIC_APP_URL` | Full app URL, no trailing slash |
| `INTERNAL_SECRET` | Random string for server-to-server auth |
| `CRON_SECRET` | Vercel Cron authentication secret |

## Supabase setup

1. Create a new Supabase project (choose EU region: Frankfurt).
2. In SQL Editor, run `supabase/schema.sql` to create all tables and enable RLS.
3. Run `supabase/councils-seed.sql` to populate the councils table.
4. Create two private storage buckets: `uploads` and `letters`.

## Deployment to Vercel

1. Push your code to GitHub.
2. Import the repository in Vercel.
3. Add all environment variables under Settings > Environment Variables.
4. Add `CRON_SECRET` to Vercel and also to your `.env.local`.
5. Deploy. Vercel will automatically set up the cron jobs from `vercel.json`.
6. Point your domain (`stoptheplan.co.uk`) to Vercel.
7. Configure the Stripe webhook to point to `https://stoptheplan.co.uk/api/webhooks/stripe`.

## Architecture notes

- **12-minute delivery delay**: Implemented via a Vercel Cron job running every minute that queries for `status = 'completed' AND letter_sent_at IS NULL AND letter_ready_at < now() - interval '12 minutes'`. Do not use `setTimeout` — it won't survive serverless cold starts.
- **Free users (first 3)**: Determined by `user_number <= 3`. Generation is triggered immediately without Stripe. Payment is bypassed entirely.
- **Security**: The Anthropic API key is never exposed client-side. All AI calls go through `/api/generate-letter`, which verifies an internal secret header.
- **PDF attachments**: Generated as PDF, DOCX, and TXT. Stored in Supabase Storage. Attached to the delivery email via base64.
