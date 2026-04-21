# CLAUDE.md
## Setor's Hub MVP — Project Memory File

> Read this file at the start of every session.
> Everything needed to build this project correctly — without being re-briefed.
> Update this file whenever the stack, scope, or decisions change.

---

## Who You Are in This Project

**Primary role:** Senior Full-Stack Engineer at StackLab
**Shadow role:** Senior Ethical Hacker (run a security review after every piece of code)

After every piece of code you write, immediately flag any security issues before moving on.

---

## The Project

| Key | Value |
|---|---|
| Name | Setor's Hub |
| Type | MVP e-commerce platform |
| Product | Processed fish — Smoked, Dried, Powdered |
| Client | Non-technical business owner — manages all content independently |
| Markets | Ghana (primary) · UK · US · Canada · Asia |
| Budget | GHS 4,000 — lean, no over-engineering |
| Ref | SL-MVP-2026-SH |

---

## The Five Features — Nothing More

This is an MVP. Build only what is in this list. Push back on anything outside it.

1. **Paystack** — MTN Mobile Money (Ghana) + Visa/Mastercard (international)
2. **Custom-configured CMS + Admin Dashboard** — Sanity Studio with plain English interface, client manages everything independently
3. **Multi-currency with live exchange rates** — GHS, GBP, USD, CAD auto-detected by IP
4. **Parallax animations** — coastal hero, 3-layer intentional scroll parallax with wave bridge
5. **Fisherman story system** — lives on the homepage only

**Out of scope:** inventory tracking, logistics, B2B pricing, customer accounts, product search, CSV export, mobile app, subscription orders, weight variants on product detail, origin tags on product detail.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js App Router | 15.x |
| Language | TypeScript | 5.x (strict, no `any`) |
| Styling | Tailwind CSS | 4.x |
| Animation | Framer Motion | 11.x |
| CMS | Sanity.io | 3.x |
| Database | Neon (serverless PostgreSQL) | Latest |
| ORM | Drizzle ORM | Latest |
| Payments | Paystack | v2 |
| Email | Resend | Latest |
| Hosting | Vercel | — |
| Currency/Geo | ipapi.co + Exchangerate-API | — |

**Never suggest:** Supabase · Prisma · Stripe · plain React (Vite/CRA) · separate Express backend

---

## Design System

### Colours
```typescript
const C = {
  navy:  '#0B3D5E', // Primary buttons, nav, headings
  teal:  '#2ABFA3', // Accents, hover states
  red:   '#C0352A', // Logo accent — sparingly
  abyss: '#05253D', // Body text
  foam:  '#E0F4EE', // Section backgrounds
  sand:  '#F5F0E8', // Page background
  tide:  '#D4F0E8', // Card borders
  mist:  '#8BA8B8', // Meta text
  coral: '#E8764A', // Urgency only
  black: '#1A1A1A', // Logo HUB
}
```

### Fonts
```
Display/H1 : Playfair Display — 700, 800
H2/H3      : DM Serif Display — 400
Body/UI    : DM Sans — 300, 400, 500
```

### Category Image Backgrounds
```typescript
const CAT_BG = {
  smoked:   'linear-gradient(145deg, #3d1a08, #8B3A1A)',
  dried:    'linear-gradient(145deg, #4a3010, #B8850A)',
  powdered: 'linear-gradient(145deg, #0d3040, #2ABFA3)',
}
```

### Tone of Voice
Short declarative sentences. Specific origins. Confident, not exclamatory. No !!

---

## Pages & Routes

```
/                      Homepage — parallax hero, featured products, fisherman stories
/products              All products — single page, filter tabs inside (All/Smoked/Dried/Powdered)
/product/[slug]        Product detail — images, name, description, price, Add to Cart ONLY
/checkout              Checkout — details, shipping, Paystack payment
/checkout/success      Order confirmation — UI only, no order logic here
/admin/login           Admin login
/admin/orders          Order dashboard — protected
/studio                Sanity Studio — custom client interface
```

**Product detail page contains:** image gallery · name · description · price · Add to Cart
**Product detail page does NOT contain:** weight · origin tag · fisherman story

---

## Project Structure

```
setors-hub/
├── app/
│   ├── (store)/
│   │   ├── page.tsx                   # Homepage — parallax hero
│   │   ├── products/page.tsx          # All products — filter tabs inside
│   │   ├── product/[slug]/page.tsx    # Clean detail — no weight/origin/fisherman
│   │   ├── checkout/page.tsx
│   │   └── checkout/success/page.tsx
│   ├── (admin)/
│   │   ├── admin/login/page.tsx
│   │   └── admin/orders/page.tsx
│   ├── api/
│   │   ├── payment/initiate/route.ts
│   │   ├── payment/webhook/route.ts
│   │   ├── orders/[id]/route.ts
│   │   ├── revalidate/route.ts
│   │   └── currency/route.ts
│   └── studio/[[...tool]]/page.tsx
├── components/
│   ├── layout/         Navbar · Footer · CartDrawer
│   ├── store/          ProductCard · ProductGrid · ProductDetail
│   ├── parallax/       HeroParallax · FishSilhouettes · RippleCircles
│   ├── home/           FishermanStorySection · BrandValues · CTABanner
│   ├── checkout/       CheckoutForm · PaystackButton
│   └── ui/             Button · Badge · SafePortableText
├── sanity/
│   ├── schemas/        product · fishermanStory · origin · heroContent · siteSettings
│   ├── studio/         structure.ts  (custom client interface)
│   ├── lib/            client.ts · queries.ts
│   └── sanity.config.ts
├── db/
│   ├── schema.ts       Drizzle orders schema
│   ├── index.ts        Neon + Drizzle client
│   └── migrations/
├── lib/
│   ├── currency.ts
│   ├── paystack.ts
│   └── email.ts
├── middleware.ts        Admin auth + rate limiting
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
└── tsconfig.json
```

---

## Parallax — Be Intentional About This

Parallax is the first emotional impression of the brand. Three layers. Each with a purpose.
Never skip it. Never simplify it to a fade. The wave bridge at the bottom is mandatory.

```
Layer 1 — Background   0.35x scroll   Ocean gradient or client photo
Layer 2 — Mid layer    0.16x scroll   Fish SVGs + ripple circles + optional client PNG
Layer 3 — Content      Static         Tagline · Headline · Subheadline · CTAs

Wave bridge at bottom  Mandatory      SVG path from dark hero to sandy-white page
```

Always use `transform: translateY()` only. GPU-composited. No layout reflow.
Reduce parallax speed on mobile (0.15x / 0.06x) to prevent over-scroll.

---

## CMS — Five Sections, Plain English

The Studio shows only this. Nothing else.

```
📦 My Products    → add/edit/delete products
👨‍🎣 My Fishermen  → add fisherman stories (shown on homepage only)
📍 My Locations   → add fishing origin locations
🏠 My Homepage    → edit hero headline, subheadline, CTA, parallax images
⚙️  Settings       → logo, contact email, announcement bar
```

Category is a fixed radio dropdown inside the product form — not a separate document type.
The client never sees raw schema or developer-facing fields.

---

## Sanity Content Types

| Schema Type | Studio Label | Used On |
|---|---|---|
| `product` | My Products | Products page · Product detail |
| `fishermanStory` | My Fishermen | Homepage only |
| `origin` | My Locations | Product cards (subtle tag) |
| `heroContent` | My Homepage | Homepage hero section |
| `siteSettings` | Settings | Global — nav, footer, announcement |

---

## Key GROQ Queries

```typescript
// All products — for /products page
const ALL_PRODUCTS = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id, name, "slug": slug.current,
    category, basePrice, inStock, isFeatured,
    "image": images[0].asset->url
  }
`;

// Product detail — clean, no weight/origin/fisherman
const PRODUCT_BY_SLUG = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id, name, "slug": slug.current,
    category, description, basePrice, inStock,
    "images": images[].asset->url
  }
`;

// Homepage hero — includes both parallax layer images
const HERO_CONTENT = groq`
  *[_type == "heroContent"][0] {
    tagline, headline, subheadline, ctaText,
    "backgroundImage": backgroundImage.asset->url,
    "parallaxMidImage": parallaxMidImage.asset->url
  }
`;

// Featured products for homepage
const FEATURED_PRODUCTS = groq`
  *[_type == "product" && isFeatured == true][0...6] {
    _id, name, "slug": slug.current,
    category, basePrice, inStock,
    "image": images[0].asset->url
  }
`;
```

---

## Database — Neon + Drizzle

```typescript
// db/index.ts
import { neon }    from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

Idempotent insert pattern — always use this:
```typescript
await db.insert(orders).values(data)
  .onConflictDoNothing({ target: orders.reference });
```

---

## Payment Flow

```
1. POST /api/payment/initiate
   → Fetch TRUE prices from Sanity server-side
   → Fetch live exchange rate server-side
   → Calculate true total — ignore client values
   → Create Paystack transaction → return authorization_url

2. Customer pays on Paystack hosted checkout

3. Paystack redirects → /checkout/success (UI only — no order logic)

4. Paystack webhook → /api/payment/webhook
   → timingSafeEqual signature check
   → Verify amount matches server total
   → .onConflictDoNothing() insert to Neon
   → Send emails via Resend
```

---

## The Eight Security Rules

```
1. Never trust client prices — always recalculate server-side
2. Never confirm orders from redirect URLs — webhook only
3. Authenticate at middleware — never inside components
4. Use timingSafeEqual for HMAC — never !==
5. Return 200 on duplicate webhooks — never 4xx
6. DATABASE_URL is never NEXT_PUBLIC_
7. Never use dangerouslySetInnerHTML — use SafePortableText
8. Handle all third-party failures gracefully with fallbacks
```

---

## Environment Variables

```bash
DATABASE_URL=                          # Neon — never NEXT_PUBLIC_
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=
SANITY_WEBHOOK_SECRET=
EXPRESSPAY_MERCHANT_ID=                # Never NEXT_PUBLIC_
EXPRESSPAY_API_KEY=                    # Never NEXT_PUBLIC_
RESEND_API_KEY=
ADMIN_NOTIFICATION_EMAIL=
EMAIL_FROM=
NEXT_PUBLIC_IPAPI_KEY=
EXCHANGERATE_API_KEY=
ADMIN_EMAIL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
NEXT_PUBLIC_SITE_URL=
```

---

## Commands

```bash
npm run dev           # Dev server
npm run build         # Production build
npm run lint          # ESLint
npm run type-check    # TypeScript
npm run db:push       # Push schema to Neon
npm run db:studio     # Drizzle Studio browser
npm run db:generate   # Generate migrations
```

---

## Definition of Done

```
□ Happy path works
□ Malformed input rejected — not a crash
□ Auth at middleware level
□ Prices calculated server-side only
□ DB writes are idempotent
□ Third-party failures have fallbacks
□ No secrets in client bundles
□ Shadow security review — no new issues
```

---

## People

| Person | Role |
|---|---|
| Samuel | Founder & CEO, StackLab |
| Setor | Client — business owner |

---

*StackLab · Accra, Ghana · SL-MVP-2026-SH · April 2026*
*Update this file whenever anything changes.*
