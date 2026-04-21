# ARCHITECTURE
## Setor's Hub MVP — System Design

---

## In One Sentence

A Next.js frontend pulls content from Sanity, processes payments via Paystack, stores orders in Neon via Drizzle, and everything runs on Vercel with zero server management.

---

## System Diagram

```
VISITOR
  │
  ▼
VERCEL EDGE (CDN + Hosting)
  │
  └── Next.js 15 App Router (TypeScript · Tailwind · Framer Motion)
        │
        ├── /           Homepage — 3-layer parallax hero (intentional)
        ├── /products   Single products page — filter tabs inside
        ├── /product/*  Product detail — images, name, description, price only
        ├── /checkout   Paystack payment flow
        ├── /admin      Protected order dashboard
        └── /studio     Sanity Studio (custom client interface)
              │
        ┌─────┼──────────────────────────┐
        │     │                          │
        ▼     ▼                          ▼
   SANITY CDN          API ROUTES        NEON (PostgreSQL)
   Products            /api/payment      Orders table
   Fishermen           /api/orders       Drizzle ORM
   Origins             /api/currency
   Hero content        /api/revalidate
   Site settings
        │                    │
        │               ┌────┴────┐
        │               ▼         ▼
        │           PAYSTACK    RESEND
        │           Payments    Emails
        │
        └── ipapi.co + Exchangerate-API
            Currency detection
```

---

## Layer Decisions

### Next.js 15 — Framework

One codebase for the storefront, admin dashboard, and API routes. No separate backend.

- **ISR** — product pages pre-built, revalidated when Sanity content changes
- **Server Components** — product data fetched server-side, no API keys in browser
- **App Router** — clean route structure, layouts per section

---

### Sanity v3 — CMS

All content the client manages lives in Sanity. The Studio is configured with a custom interface — plain English labels, simplified sidebar. The client sees her business, not a developer tool.

**What the client manages:**
```
📦 My Products    name · type · description · photos · price · stock · featured
👨‍🎣 My Fishermen  name · location · photo · story · years
📍 My Locations   name · region · country
🏠 My Homepage    headline · subheadline · CTA · parallax images
⚙️  Settings       logo · contact email · announcement bar
```

Category (Smoked / Dried / Powdered) is a fixed radio dropdown inside the product form. No separate category documents.

Images served via Sanity CDN — auto-optimised, globally delivered, no extra infrastructure.

---

### Neon + Drizzle — Database

Orders stored in Neon (serverless PostgreSQL). Schema managed by Drizzle ORM.

**Why Neon over Supabase:**
- Supabase free tier pauses after 7 days of inactivity — unacceptable for a live store
- Neon never pauses, never sleeps on the free tier
- Serverless driver handles connection pooling automatically on Vercel

**Why Drizzle over Prisma:**
- Lighter bundle, faster cold starts in serverless
- TypeScript-first — schema defined in code
- SQL-like query syntax — no learning curve

---

### Paystack — Payments

One integration covers both markets:

| Market | Method |
|---|---|
| Ghana | MTN Mobile Money |
| UK · US · Canada · Asia | Visa / Mastercard |

Prices are **always** recalculated server-side before Paystack is called. The client total is ignored. This prevents price manipulation.

---

### Framer Motion — Parallax

Three independently scrolling layers on the homepage hero:

| Layer | Speed | Content |
|---|---|---|
| Background | 0.35x scroll | Ocean gradient or client photo |
| Mid layer | 0.16x scroll | Fish SVGs + ripple circles |
| Content | Static | Headline · Subheadline · CTAs |

SVG wave bridge at the bottom transitions hero to page. Mandatory — never replaced with gradient or hard edge.

All animation uses `transform: translateY()` only — GPU-composited, no layout reflow.

---

### Vercel — Hosting

Zero configuration. Connected to GitHub. Every push to `main` deploys automatically.

- HTTPS automatic
- Global CDN automatic
- Serverless functions for API routes
- Preview deployments on every pull request

---

## ISR Strategy

| Page | Render | Revalidation |
|---|---|---|
| Homepage | ISR | 60s + Sanity webhook |
| Products | ISR | 60s + Sanity webhook |
| Product detail | ISR | 60s + Sanity webhook |
| Checkout | Dynamic | None |
| Admin orders | Dynamic (server) | None |

Sanity webhook → `revalidatePath()` → pages update in seconds on content publish.

---

## Free Tier Budget

| Service | Free Limit | Expected Usage |
|---|---|---|
| Vercel | 100GB bandwidth/month | Well under |
| Sanity | 10GB assets, 500K API requests | Well under |
| Neon | 0.5GB, never pauses | ~1MB per 10,000 orders |
| Resend | 3,000 emails/month | Well under |
| ipapi.co | 1,000 requests/day | Adequate |
| Exchangerate-API | 1,500 requests/month | Well under |

**Monthly infrastructure cost: GHS 0**
Paystack charges per transaction only — no monthly fee.

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
