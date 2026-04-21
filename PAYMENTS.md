# PAYMENTS
## Paystack Integration — Setor's Hub MVP

---

## Overview

One Paystack integration covers both markets:

| Market | Method |
|---|---|
| Ghana | MTN Mobile Money |
| UK · US · Canada · Asia | Visa / Mastercard |

---

## Paystack Setup

1. Create account at `paystack.com`
2. Complete business verification
3. Go to **Settings → API Keys & Webhooks**
4. Copy test keys to `.env.local`
5. Set webhook URL: `https://setorshub.com/api/payment/webhook`

---

## Payment Flow

```
1. Customer clicks Pay on checkout page

2. POST /api/payment/initiate
   → Fetch TRUE product prices from Sanity (server-side)
   → Fetch live exchange rate (server-side)
   → Calculate true total — client values are IGNORED
   → Call Paystack API → get authorization_url
   → Return URL to browser

3. Browser redirects customer to Paystack hosted checkout
   → PCI-DSS compliance is Paystack's responsibility
   → Card or Mobile Money payment completed

4. Paystack redirects to /checkout/success?ref=xxx
   → This page shows "Processing your order..." ONLY
   → No order logic here — redirect URL is user-controlled

5. Paystack fires webhook to /api/payment/webhook
   → Verify HMAC signature (timingSafeEqual)
   → Verify amount matches server-calculated total
   → Write order to Neon with .onConflictDoNothing()
   → Send confirmation email to customer
   → Send notification email to client
```

---

## Payment Initiation Route

```typescript
// app/api/payment/initiate/route.ts
import { NextRequest }  from 'next/server';
import { sanityClient } from '@/sanity/lib/client';
import { getLiveRate }  from '@/lib/currency';

export async function POST(req: NextRequest) {
  const { cartItems, currency, customerEmail, metadata } = await req.json();

  // 1. Validate currency
  const validCurrencies = ['GHS', 'GBP', 'USD', 'CAD'];
  if (!validCurrencies.includes(currency)) {
    return Response.json({ error: 'Invalid currency' }, { status: 400 });
  }

  // 2. Validate cart
  if (!cartItems?.length) {
    return Response.json({ error: 'Cart is empty' }, { status: 400 });
  }

  // 3. Fetch TRUE prices from Sanity — never trust client
  const productIds = cartItems.map((i: any) => i.productId);
  const products   = await sanityClient.fetch(
    `*[_type == "product" && _id in $ids]{ _id, basePrice, inStock, name, category }`,
    { ids: productIds }
  );

  // 4. Validate all products exist and are in stock
  for (const item of cartItems) {
    const product = products.find((p: any) => p._id === item.productId);
    if (!product)         return Response.json({ error: `Product not found` }, { status: 400 });
    if (!product.inStock) return Response.json({ error: `${product.name} is out of stock` }, { status: 400 });
  }

  // 5. Get live exchange rate server-side
  const rate = await getLiveRate('USD', currency);

  // 6. Calculate TRUE total — client total is ignored
  const trueTotal = cartItems.reduce((sum: number, item: any) => {
    const product = products.find((p: any) => p._id === item.productId);
    const qty     = Math.max(1, Math.min(100, Math.floor(Number(item.qty))));
    return sum + (product.basePrice * rate * qty);
  }, 0);

  // 7. Paystack amount in smallest unit (kobo/pence/cents)
  const paystackAmount = Math.round(trueTotal * 100);

  // 8. Create Paystack transaction
  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method:  'POST',
    headers: {
      'Authorization': `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      'Content-Type':  'application/json',
    },
    body: JSON.stringify({
      email:    customerEmail,
      amount:   paystackAmount,
      currency,
      metadata: {
        ...metadata,
        serverTotal:    trueTotal,
        serverCurrency: currency,
        items: cartItems.map((i: any) => ({
          productId: i.productId,
          name:      products.find((p: any) => p._id === i.productId)?.name,
          category:  products.find((p: any) => p._id === i.productId)?.category,
          qty:       i.qty,
          unitPrice: products.find((p: any) => p._id === i.productId)?.basePrice * rate,
          currency,
        })),
      },
    }),
  });

  const data = await res.json();
  if (!data.status) {
    return Response.json({ error: 'Payment initiation failed' }, { status: 500 });
  }

  return Response.json({ authorizationUrl: data.data.authorization_url });
}
```

---

## Webhook Handler

```typescript
// app/api/payment/webhook/route.ts
import { createHmac, timingSafeEqual } from 'crypto';
import { db }                          from '@/db';
import { orders }                      from '@/db/schema';
import { sendOrderConfirmation,
         sendAdminNotification }       from '@/lib/email';

export async function POST(req: Request) {
  const body      = await req.text();
  const signature = req.headers.get('x-paystack-signature') ?? '';

  // 1. Verify signature — constant-time comparison, no timing attacks
  const hash    = createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!)
                    .update(body).digest('hex');
  const hashBuf = Buffer.from(hash,      'hex');
  const sigBuf  = Buffer.from(signature, 'hex');

  if (hashBuf.length !== sigBuf.length || !timingSafeEqual(hashBuf, sigBuf)) {
    return new Response('Unauthorized', { status: 401 });
  }

  const event = JSON.parse(body);

  // 2. Only process successful charges
  if (event.event !== 'charge.success') {
    return new Response('OK', { status: 200 });
  }

  const { data }     = event;
  const { metadata } = data;

  // 3. Verify amount matches server-calculated total
  const expectedKobo = Math.round(metadata.serverTotal * 100);
  if (Math.abs(data.amount - expectedKobo) > 1) {
    console.error(`Amount mismatch — expected: ${expectedKobo}, got: ${data.amount}`);
    return new Response('Amount mismatch', { status: 400 });
  }

  // 4. Write order — idempotent insert
  await db.insert(orders).values({
    reference:       data.reference,
    customerName:    metadata.customerName,
    customerEmail:   data.customer.email,
    customerPhone:   metadata.customerPhone ?? null,
    shippingAddress: metadata.shippingAddress,
    items:           metadata.items,
    subtotal:        String(metadata.serverTotal),
    total:           String(data.amount / 100),
    currency:        data.currency,
    paymentMethod:   data.channel === 'mobile_money' ? 'mobile_money' : 'card',
    amountPaid:      String(data.amount / 100),
    paystackData:    data,
  }).onConflictDoNothing({ target: orders.reference });
  // Duplicate webhook = silently ignored, return 200 so Paystack stops retrying

  // 5. Send emails
  await Promise.allSettled([
    sendOrderConfirmation(data.customer.email, metadata),
    sendAdminNotification(process.env.ADMIN_NOTIFICATION_EMAIL!, metadata),
  ]);

  return new Response('OK', { status: 200 });
}
```

---

## Currency Utility

```typescript
// lib/currency.ts
import { unstable_cache } from 'next/cache';

const CURRENCY_MAP: Record<string, string> = {
  GH: 'GHS', GB: 'GBP', US: 'USD', CA: 'CAD',
};

// Detect currency from visitor IP
export async function detectCurrency(ip: string): Promise<string> {
  const controller = new AbortController();
  const timeout    = setTimeout(() => controller.abort(), 2000);
  try {
    const res  = await fetch(`https://ipapi.co/${ip}/country_code/`, { signal: controller.signal });
    clearTimeout(timeout);
    const code = (await res.text()).trim();
    return CURRENCY_MAP[code] ?? 'USD';
  } catch {
    return 'USD'; // Graceful fallback — never crash for currency
  }
}

// Live exchange rate — cached 1 hour across all serverless instances
export const getLiveRate = unstable_cache(
  async (from: string, to: string): Promise<number> => {
    try {
      const res  = await fetch(
        `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGERATE_API_KEY}/pair/${from}/${to}`
      );
      const data = await res.json();
      return data.conversion_rate ?? 1;
    } catch {
      return 1; // Fallback — USD baseline
    }
  },
  ['exchange-rate'],
  { revalidate: 3600 }
);
```

---

## Test Mode Checklist

```
□ Successful card payment creates order in Neon
□ Successful MTN MoMo payment creates order in Neon
□ Failed payment does NOT create order
□ Duplicate webhook does NOT create duplicate order
□ Order confirmation email arrives in customer inbox
□ Admin notification email arrives in client inbox
□ /checkout/success shows "processing" without creating order
□ Tampered price in browser → server recalculates correctly
□ Amount mismatch → webhook returns 400, no order created
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
