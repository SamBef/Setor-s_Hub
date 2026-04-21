# ENVIRONMENT VARIABLES
## Setor's Hub MVP

---

## Golden Rules

- **Never commit `.env.local`** — it is gitignored
- **Never use `NEXT_PUBLIC_`** on secret keys — they bundle into the browser
- **Every variable here is required** — missing any causes failures
- Production variables are set in Vercel → Settings → Environment Variables

---

## All Variables

### Neon Database

```bash
# Full Neon connection string — server-side only, NEVER NEXT_PUBLIC_
# Found at: neon.tech → project → Dashboard → Connection String (Node.js format)
DATABASE_URL=
```

---

### Sanity CMS

```bash
# Sanity project ID — found at sanity.io/manage → project → API
NEXT_PUBLIC_SANITY_PROJECT_ID=

# Dataset name
NEXT_PUBLIC_SANITY_DATASET=production

# Read token for server components
# Created at: sanity.io/manage → API → Tokens → Add token (Viewer role)
SANITY_API_TOKEN=

# Webhook secret for content revalidation
# Generate: openssl rand -base64 32
SANITY_WEBHOOK_SECRET=
```

---

### Paystack

```bash
# Public key — safe to expose in browser
# Found at: dashboard.paystack.com → Settings → API Keys & Webhooks
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=

# Secret key — SERVER SIDE ONLY, never NEXT_PUBLIC_
# Same location as above
PAYSTACK_SECRET_KEY=
```

> Test keys: `pk_test_` / `sk_test_` — use locally
> Live keys: `pk_live_` / `sk_live_` — use in Vercel production only

---

### Resend Email

```bash
# API key — created at resend.com → API Keys
RESEND_API_KEY=

# Client's email — receives notification on every new order
ADMIN_NOTIFICATION_EMAIL=setor@setorshub.com

# From address shown on customer confirmation emails
# Must be a verified domain in Resend (or use onboarding@resend.dev for testing)
EMAIL_FROM=orders@setorshub.com
```

---

### Currency & Geolocation

```bash
# ipapi.co — detects visitor country for currency auto-detection
# Free tier: 1,000 requests/day — sufficient for MVP
NEXT_PUBLIC_IPAPI_KEY=

# Exchangerate-API — live rates for GHS, GBP, USD, CAD
# Free tier: 1,500 requests/month — sufficient for MVP
# Created at: exchangerate-api.com
EXCHANGERATE_API_KEY=
```

---

### Admin Authentication

```bash
# The ONE email address allowed to access /admin/orders
ADMIN_EMAIL=setor@setorshub.com

# Session signing secret — generate: openssl rand -base64 32
NEXTAUTH_SECRET=

# Full site URL — localhost for dev, production URL for live
NEXTAUTH_URL=https://setorshub.com
```

---

### App

```bash
# Canonical URL — used in emails and metadata
NEXT_PUBLIC_SITE_URL=https://setorshub.com
```

---

## .env.example File

```bash
# .env.example — safe to commit, copy to .env.local

# Neon
DATABASE_URL=

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
SANITY_WEBHOOK_SECRET=

# Paystack
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=
PAYSTACK_SECRET_KEY=

# Resend
RESEND_API_KEY=
ADMIN_NOTIFICATION_EMAIL=
EMAIL_FROM=

# Currency
NEXT_PUBLIC_IPAPI_KEY=
EXCHANGERATE_API_KEY=

# Auth
ADMIN_EMAIL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Vercel Setup

1. Go to Vercel project → **Settings → Environment Variables**
2. Add each variable above
3. Set environment scope:
   - **Production** → live Paystack keys, production dataset
   - **Preview** → test Paystack keys, development dataset
4. Redeploy after adding variables

---

## Security Checklist

```
□ .env.local not tracked by Git (check: git status)
□ DATABASE_URL has no NEXT_PUBLIC_ prefix
□ PAYSTACK_SECRET_KEY has no NEXT_PUBLIC_ prefix
□ NEXTAUTH_SECRET is 32+ random characters
□ Live Paystack keys only in Vercel production
□ Test Paystack keys only in .env.local
□ ADMIN_EMAIL is set to client's real email
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
