# Setor's Hub — MVP

> Premium processed seafood. Delivered worldwide.

**Built by StackLab Technology Solutions · Accra, Ghana**
Document Ref: `SL-MVP-2026-SH` · Version 1.0

---

## What This Is

Setor's Hub is a coastal e-commerce platform selling processed and packaged fish in three categories — Smoked, Dried, and Powdered — to customers in Ghana, the UK, the US, Canada, and Asia.

---

## Five Features

| # | Feature |
|---|---|
| 1 | Paystack — MTN Mobile Money + Visa/Mastercard |
| 2 | Custom CMS + Admin Dashboard |
| 3 | Multi-currency with live exchange rates |
| 4 | Parallax animations — coastal hero |
| 5 | Fisherman story system (homepage) |

---

## Pages

| Page | Route |
|---|---|
| Homepage | `/` |
| Products | `/products` |
| Product Detail | `/product/[slug]` |
| Checkout | `/checkout` |
| Order Confirmation | `/checkout/success` |
| Admin Login | `/admin/login` |
| Order Dashboard | `/admin/orders` |
| CMS Studio | `/studio` |

---

## Quick Links

| Resource | URL |
|---|---|
| Live Site | `https://setorshub.com` |
| CMS Studio | `https://setorshub.com/studio` |
| Admin | `https://setorshub.com/admin/orders` |
| Vercel | `https://vercel.com/stacklab/setors-hub` |
| Neon | `https://console.neon.tech` |
| Paystack | `https://dashboard.paystack.com` |
| GitHub | `https://github.com/stacklab/setors-hub` |

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js App Router | 15.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| Animation | Framer Motion | 11.x |
| CMS | Sanity.io | 3.x |
| Database | Neon (PostgreSQL) | Latest |
| ORM | Drizzle ORM | Latest |
| Payments | Paystack | v2 |
| Email | Resend | Latest |
| Hosting | Vercel | — |

---

## Repository Structure

```
setors-hub/
├── app/
│   ├── (store)/
│   │   ├── page.tsx                    # Homepage — parallax hero
│   │   ├── products/
│   │   │   └── page.tsx                # All products — filter tabs inside
│   │   ├── product/
│   │   │   └── [slug]/page.tsx         # Product detail — clean
│   │   ├── checkout/
│   │   │   ├── page.tsx                # Checkout flow
│   │   │   └── success/page.tsx        # Order confirmation
│   │   └── layout.tsx
│   ├── (admin)/
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   └── orders/page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── payment/
│   │   │   ├── initiate/route.ts
│   │   │   └── webhook/route.ts
│   │   ├── orders/[id]/route.ts
│   │   ├── revalidate/route.ts
│   │   └── currency/route.ts
│   └── studio/[[...tool]]/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── CartDrawer.tsx
│   ├── store/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   └── ProductDetail.tsx
│   ├── parallax/
│   │   ├── HeroParallax.tsx
│   │   ├── FishSilhouettes.tsx
│   │   └── RippleCircles.tsx
│   ├── home/
│   │   ├── FishermanStorySection.tsx
│   │   ├── BrandValues.tsx
│   │   └── CTABanner.tsx
│   ├── checkout/
│   │   ├── CheckoutForm.tsx
│   │   └── PaystackButton.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── SafePortableText.tsx
│
├── sanity/
│   ├── schemas/
│   │   ├── product.ts
│   │   ├── fishermanStory.ts
│   │   ├── origin.ts
│   │   ├── heroContent.ts
│   │   └── siteSettings.ts
│   ├── studio/
│   │   └── structure.ts               # Custom client-friendly interface
│   ├── lib/
│   │   ├── client.ts
│   │   └── queries.ts
│   └── sanity.config.ts
│
├── db/
│   ├── schema.ts                       # Drizzle orders schema
│   ├── index.ts                        # Neon + Drizzle client
│   └── migrations/
│
├── lib/
│   ├── currency.ts
│   ├── paystack.ts
│   └── email.ts
│
├── styles/
│   └── globals.css
│
├── public/
│   ├── logo.svg
│   └── robots.txt
│
├── middleware.ts                       # Admin auth + rate limiting
├── .env.example
├── .env.local                          # Never commit
├── next.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
└── tsconfig.json
```

---

## Getting Started

```bash
git clone https://github.com/stacklab/setors-hub.git
cd setors-hub
npm install
cp .env.example .env.local
# Fill in .env.local — see ENVIRONMENT.md
npm run dev
```

See [SETUP.md](./SETUP.md) for full step-by-step instructions.

---

## Key Commands

```bash
npm run dev           # Start dev server (localhost:3000)
npm run build         # Production build
npm run lint          # ESLint
npm run type-check    # TypeScript check
npm run db:push       # Apply schema to Neon
npm run db:studio     # Browse database locally
```

---

## Documentation Index

| File | What It Covers |
|---|---|
| `CLAUDE.md` | Project memory — read this first |
| `README.md` | This file |
| `SETUP.md` | Local development setup |
| `ENVIRONMENT.md` | All environment variables |
| `ARCHITECTURE.md` | System design decisions |
| `DATABASE.md` | Neon + Drizzle schema and queries |
| `CMS_SCHEMA.md` | Sanity schemas and GROQ queries |
| `PAYMENTS.md` | Paystack integration |
| `DESIGN_SYSTEM.md` | Colours, fonts, components, parallax |
| `DEPLOYMENT.md` | Production deployment guide |
| `CLIENT_CMS_GUIDE.md` | Non-technical guide for Setor |
| `SECURITY.md` | Security rules and checklist |

---

*StackLab Technology Solutions · Accra, Ghana · SL-MVP-2026-SH · April 2026*
