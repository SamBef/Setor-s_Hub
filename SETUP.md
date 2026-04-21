# SETUP
## Local Development — Setor's Hub MVP

---

## Prerequisites

| Tool | Minimum Version | Check |
|---|---|---|
| Node.js | 20.x | `node --version` |
| npm | 10.x | `npm --version` |
| Git | Any | `git --version` |

---

## Step 1 — Clone

```bash
git clone https://github.com/stacklab/setors-hub.git
cd setors-hub
npm install
```

---

## Step 2 — Environment File

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in every value. See [ENVIRONMENT.md](./ENVIRONMENT.md) for the full reference and where to find each value.

---

## Step 3 — Neon Database

1. Go to `neon.tech` — create a free account
2. Create a new project named `setors-hub`
3. Copy the **Connection String** from the dashboard
4. Paste it as `DATABASE_URL` in `.env.local`
5. Run the schema push:

```bash
npm run db:push
```

This creates the `orders` table in Neon automatically. No manual SQL needed.

---

## Step 4 — Sanity CMS

```bash
# Install Sanity CLI
npm install -g @sanity/cli

# Log in
sanity login

# If creating a new project:
sanity init --project setors-hub

# Copy the project ID to NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local
```

If the project already exists, copy the project ID from `sanity.io/manage`.

---

## Step 5 — Start Dev Server

```bash
npm run dev
```

| URL | What |
|---|---|
| `http://localhost:3000` | Storefront |
| `http://localhost:3000/products` | Products page |
| `http://localhost:3000/studio` | CMS Studio |
| `http://localhost:3000/admin/orders` | Order dashboard |

---

## Step 6 — Add Sample Content in Studio

Open `http://localhost:3000/studio` and add content in this order:

1. **📍 My Locations** — add at least one (e.g. Cape Coast, Ghana)
2. **👨‍🎣 My Fishermen** — add at least one fisherman story
3. **📦 My Products** — add at least one product per type (Smoked, Dried, Powdered)
4. **🏠 My Homepage** — fill in headline, subheadline, CTA text
5. **⚙️ Settings** — set site name and contact email

---

## Step 7 — Test Payments

Use Paystack test keys in `.env.local`:

```bash
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxx
```

**Test card numbers:**

| Card | Number |
|---|---|
| Visa (success) | 4084084084084081 |
| Mastercard (success) | 5060666666666666 |

Any future expiry date. Any 3-digit CVV.

**MTN Mobile Money test:** Phone `0551234987` — OTP `123456`

**Test webhooks locally with ngrok:**

```bash
npm install -g ngrok
ngrok http 3000
# Copy the https URL e.g. https://abc123.ngrok.io
# Set webhook in Paystack dashboard:
# https://abc123.ngrok.io/api/payment/webhook
```

---

## Common Issues

**`sanity: command not found`**
```bash
npm install -g @sanity/cli
```

**Products not showing on site**
- Check `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- Confirm products are published in Studio (not just saved as draft)

**Database connection error**
- Check `DATABASE_URL` in `.env.local` is the full Neon connection string
- Neon free tier never pauses — if it errors, re-check the string format

**Currency showing wrong**
- ipapi.co detects your actual location in development
- This is expected behaviour — it will correctly detect customer locations in production

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
