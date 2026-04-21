# DEPLOYMENT
## Production Deployment — Setor's Hub MVP

---

## Overview

Deployment is fully automated. Every push to `main` deploys to production.
No manual steps after initial setup.

---

## One-Time Setup

### Step 1 — Connect GitHub to Vercel

1. Go to `vercel.com` → sign in with StackLab GitHub account
2. Click **Add New Project** → Import `setors-hub` repository
3. Vercel detects Next.js automatically — no configuration needed
4. Click **Deploy** (first deploy will fail gracefully without env vars — that's fine)

---

### Step 2 — Add Environment Variables

Go to Vercel project → **Settings → Environment Variables** and add every variable from [ENVIRONMENT.md](./ENVIRONMENT.md).

Set environment scope carefully:

| Variable | Production | Preview |
|---|---|---|
| `PAYSTACK_SECRET_KEY` | `sk_live_xxx` | `sk_test_xxx` |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | `pk_live_xxx` | `pk_test_xxx` |
| `DATABASE_URL` | Neon production branch | Neon dev branch |
| All others | Same value | Same value |

**Critical check:**
```
✅ DATABASE_URL — no NEXT_PUBLIC_ prefix
✅ PAYSTACK_SECRET_KEY — no NEXT_PUBLIC_ prefix
✅ NEXTAUTH_SECRET — 32+ random characters
✅ NEXTAUTH_URL — https://setorshub.com (production)
✅ NEXT_PUBLIC_SITE_URL — https://setorshub.com (production)
```

---

### Step 3 — Connect the Domain

1. Go to Vercel project → **Settings → Domains → Add Domain**
2. Enter `setorshub.com`
3. Add DNS records at your domain registrar:

```
Type   Name   Value
A      @      76.76.21.21
CNAME  www    cname.vercel-dns.com
```

Or switch nameservers entirely:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

SSL certificate is automatic — no action needed.

---

### Step 4 — Sanity CORS

1. Go to `sanity.io/manage` → project → **API → CORS Origins**
2. Add `https://setorshub.com`
3. Add `https://www.setorshub.com`
4. Remove any wildcard `*` entries

---

### Step 5 — Paystack Webhook

1. Go to `dashboard.paystack.com` → **Settings → API Keys & Webhooks**
2. Set Webhook URL: `https://setorshub.com/api/payment/webhook`
3. Save

---

### Step 6 — Sanity Content Webhooks (Auto-Revalidation)

When Setor publishes content, the site updates automatically.

1. Go to `sanity.io/manage` → project → **API → Webhooks → Add Webhook**
2. Configure:
   - Name: `Vercel Revalidation`
   - URL: `https://setorshub.com/api/revalidate`
   - Dataset: `production`
   - Trigger on: Create, Update, Delete
   - Secret: copy value of `SANITY_WEBHOOK_SECRET`

3. The revalidation handler:

```typescript
// app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache';
import { parseBody }      from 'next-sanity/webhook';

export async function POST(req: Request) {
  const { isValidSignature } = await parseBody(req, process.env.SANITY_WEBHOOK_SECRET);

  if (!isValidSignature) {
    return new Response('Invalid signature', { status: 401 });
  }

  revalidatePath('/', 'page');
  revalidatePath('/products', 'page');
  revalidatePath('/product/[slug]', 'page');

  return Response.json({ revalidated: true });
}
```

---

### Step 7 — Apply Database Schema

```bash
# From local machine with DATABASE_URL set to production Neon connection string
npm run db:push
```

---

### Step 8 — Trigger First Clean Deploy

```bash
git commit --allow-empty -m "chore: trigger production deploy"
git push origin main
```

---

## Ongoing Deployment

```
Developer pushes to main
  → Vercel detects push
  → Runs npm run build
  → Deploys new version (takes ~2 minutes)
  → Zero downtime — old version serves until new is ready
```

Preview deployments are created automatically on every pull request.

---

## Rollback

If something breaks:

1. Vercel project → **Deployments**
2. Find the last working deployment
3. Click **...** → **Promote to Production**

Takes ~30 seconds. No code changes needed.

---

## Pre-Launch Checklist

```
□ All environment variables set in Vercel (production)
□ Domain connected and SSL active (green padlock)
□ Live Paystack keys configured — not test keys
□ Paystack webhook URL set to production domain
□ Sanity CORS restricted to production domain
□ Sanity webhook configured for auto-revalidation
□ Database schema applied to Neon production
□ At least 3 products in Sanity (one per type)
□ Hero content document created in Studio
□ Site settings document created in Studio
□ Test order placed with live Paystack keys
□ Order confirmation email received by test customer
□ Admin notification received by client email
□ Order appears in /admin/orders dashboard
□ Currency detection working (test with VPN if needed)
□ Lighthouse mobile score 90+
□ robots.txt accessible at /robots.txt
□ Client CMS training completed
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
