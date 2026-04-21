# DATABASE
## Neon + Drizzle ORM — Setor's Hub MVP

---

## Overview

| Item | Detail |
|---|---|
| Database | Neon — serverless PostgreSQL |
| ORM | Drizzle ORM |
| Why not Supabase | Free tier pauses after 7 days — unacceptable for a live store |
| Why not Prisma | Drizzle is lighter, faster in serverless, SQL-like syntax |
| Monthly cost | GHS 0 — free tier covers MVP indefinitely |

---

## Neon Setup

1. Go to `neon.tech` → create free account
2. Create project named `setors-hub`
3. Copy the **Connection String** (Node.js format)
4. Paste as `DATABASE_URL` in `.env.local`

---

## Install

```bash
npm install drizzle-orm @neondatabase/serverless
npm install -D drizzle-kit
```

---

## Schema

```typescript
// db/schema.ts
import {
  pgTable, uuid, text, numeric,
  jsonb, timestamp, index
} from 'drizzle-orm/pg-core';

export const orders = pgTable('orders', {
  id:              uuid('id').primaryKey().defaultRandom(),
  createdAt:       timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  reference:       text('reference').unique().notNull(),
  status:          text('status')
                     .$type<'received' | 'processing' | 'dispatched' | 'delivered'>()
                     .default('received')
                     .notNull(),
  customerName:    text('customer_name').notNull(),
  customerEmail:   text('customer_email').notNull(),
  customerPhone:   text('customer_phone'),
  shippingAddress: jsonb('shipping_address').$type<ShippingAddress>().notNull(),
  items:           jsonb('items').$type<OrderItem[]>().notNull(),
  subtotal:        numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
  total:           numeric('total',    { precision: 10, scale: 2 }).notNull(),
  currency:        text('currency').$type<'GHS' | 'GBP' | 'USD' | 'CAD'>().notNull(),
  paymentMethod:   text('payment_method').$type<'card' | 'mobile_money'>(),
  amountPaid:      numeric('amount_paid', { precision: 10, scale: 2 }),
  paystackData:    jsonb('paystack_data'),
},
(t) => ({
  createdAtIdx: index('orders_created_at_idx').on(t.createdAt),
  statusIdx:    index('orders_status_idx').on(t.status),
  referenceIdx: index('orders_reference_idx').on(t.reference),
}));
```

---

## TypeScript Types

```typescript
// db/types.ts
export type ShippingAddress = {
  line1:      string;
  line2?:     string;
  city:       string;
  country:    string;
  postalCode: string;
};

export type OrderItem = {
  productId: string;
  name:      string;
  category:  'smoked' | 'dried' | 'powdered';
  qty:       number;
  unitPrice: number;
  currency:  string;
};
```

---

## Database Client

```typescript
// db/index.ts
import { neon }    from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
export { schema };
```

---

## Drizzle Config

```typescript
// drizzle.config.ts
import type { Config } from 'drizzle-kit';

export default {
  schema:    './db/schema.ts',
  out:       './db/migrations',
  dialect:   'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL! },
} satisfies Config;
```

Add to `package.json`:

```json
{
  "scripts": {
    "db:push":     "drizzle-kit push",
    "db:generate": "drizzle-kit generate",
    "db:migrate":  "drizzle-kit migrate",
    "db:studio":   "drizzle-kit studio"
  }
}
```

---

## Apply Schema

```bash
# Push schema directly — fastest for MVP
npm run db:push
```

---

## Query Patterns

### Insert Order (idempotent)

```typescript
await db
  .insert(orders)
  .values(orderData)
  .onConflictDoNothing({ target: orders.reference });
// Duplicate reference = silently ignored. Return 200 to Paystack.
```

### Read All Orders (admin)

```typescript
import { desc } from 'drizzle-orm';

const allOrders = await db
  .select()
  .from(orders)
  .orderBy(desc(orders.createdAt));
```

### Update Order Status

```typescript
import { eq } from 'drizzle-orm';

await db
  .update(orders)
  .set({ status })
  .where(eq(orders.id, params.id));
```

### Filter by Status

```typescript
import { eq, desc } from 'drizzle-orm';

const dispatched = await db
  .select()
  .from(orders)
  .where(eq(orders.status, 'dispatched'))
  .orderBy(desc(orders.createdAt));
```

---

## Neon Free Tier

| Resource | Limit | Notes |
|---|---|---|
| Storage | 0.5 GB | ~1MB per 10,000 orders |
| Pausing | Never | Key advantage — always on |
| Connections | Unlimited | Serverless driver handles pooling |
| Monthly cost | GHS 0 | Free tier covers MVP indefinitely |

---

## Local Database Browser

```bash
npm run db:studio
# Opens browser UI at localhost:4983
# Browse and edit orders during development
```

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
