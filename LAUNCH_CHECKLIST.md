# StopThePlan — Pre-Launch Checklist

Work through this list top to bottom before going live.

---

## Infrastructure setup

- [ ] **1. Create Supabase project**
  - Go to supabase.com → New project
  - Choose region: **Europe West (Frankfurt)** — required for UK GDPR compliance
  - Note your project URL and API keys (Settings > API)

- [ ] **2. Run database schema**
  - Open SQL Editor in Supabase dashboard
  - Paste contents of `supabase/schema.sql` and run

- [ ] **3. Enable Row Level Security**
  - Confirm RLS is enabled on `submissions` and `reviews` (included in schema.sql)

- [ ] **4. Seed councils table**
  - In SQL Editor, paste contents of `supabase/councils-seed.sql` and run

- [ ] **5. Create Supabase Storage buckets**
  - Go to Storage > New bucket
  - Create `uploads` — private (not public)
  - Create `letters` — private (not public)

## Payments

- [ ] **6. Create Stripe account**
  - Go to dashboard.stripe.com
  - Complete business verification
  - Note secret key, publishable key

- [ ] **7. Configure Stripe webhook**
  - Developers > Webhooks > Add endpoint
  - URL: `https://stoptheplan.co.uk/api/webhooks/stripe`
  - Events to listen for: `checkout.session.completed`
  - Copy the signing secret (`whsec_...`)

## Email

- [ ] **8. Create Resend account**
  - Go to resend.com
  - Add domain: `stoptheplan.co.uk`
  - Add DNS records as instructed (usually MX + DKIM/SPF)
  - Wait for domain verification (usually minutes)
  - Note API key

## Deployment

- [ ] **9. Deploy to Vercel**
  - Push code to GitHub
  - Go to vercel.com → Import repository
  - Framework: Next.js (auto-detected)
  - Add all environment variables (see .env.example)
  - Deploy

- [ ] **10. Point domain to Vercel**
  - In Vercel: Settings > Domains > Add `stoptheplan.co.uk`
  - Update DNS at your registrar to point to Vercel's nameservers or CNAME

- [ ] **11. Verify Vercel Cron jobs**
  - Go to Vercel project > Settings > Cron Jobs
  - Confirm two jobs appear:
    - `/api/cron/send-letters` — every minute
    - `/api/cron/send-followups` — every 5 minutes
  - Set `CRON_SECRET` env var in Vercel (same value as in .env.local)

## End-to-end testing

- [ ] **12. Free user test (full flow)**
  - Open https://stoptheplan.co.uk/object
  - Complete the form as user number 1 (first submission)
  - Submit — should redirect to /processing
  - Wait up to 15 minutes
  - Confirm confirmation email received within 1 minute
  - Confirm letter delivery email received within 15 minutes
  - Confirm three attachments: PDF, DOCX, TXT
  - Click review link — confirm /review page works
  - Check /admin — confirm submission appears, letter viewable

- [ ] **13. Paid user test (Stripe test mode)**
  - Ensure `STRIPE_SECRET_KEY` is `sk_test_...`
  - Complete full form flow as a user after the 3rd submission
  - Confirm Stripe Checkout page appears
  - Use test card: `4242 4242 4242 4242`, any future expiry, any CVC
  - Confirm redirect to /processing
  - Confirm letter arrives by email within 15 minutes

## Go live

- [ ] **14. Switch Stripe to live mode**
  - In Stripe: toggle from Test to Live
  - Update `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in Vercel to live values
  - Re-configure webhook endpoint for live mode

- [ ] **15. Verify admin panel**
  - Visit https://stoptheplan.co.uk/admin
  - Enter admin password
  - Confirm submissions, reviews, and errors are visible

- [ ] **16. First distribution**
  - Post in relevant Facebook groups and Nextdoor communities where a planning application is active
  - Example copy: "If you want to object to this planning application but don't know where to start, I used stoptheplan.co.uk — it generates a proper letter citing planning policies in about 15 minutes."
