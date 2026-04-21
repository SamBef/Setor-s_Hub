import {
  pgTable, uuid, text, numeric,
  jsonb, timestamp, index,
} from 'drizzle-orm/pg-core';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ShippingAddress = {
  line1:       string;
  line2?:      string;
  city:        string;
  country:     string;
  postalCode:  string;
};

export type OrderItem = {
  productId:  string;
  name:       string;
  category:   'smoked' | 'dried' | 'powdered';
  qty:        number;
  unitPrice:  number;
  currency:   string;
};

export type OrderStatus = 'pending' | 'received' | 'processing' | 'dispatched' | 'delivered';

// ─── Orders table ─────────────────────────────────────────────────────────────

export const orders = pgTable('orders', {
  id:              uuid('id').primaryKey().defaultRandom(),
  createdAt:       timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  reference:       text('reference').unique().notNull(),   // ExpressPay order-id — idempotency key
  status:          text('status')
                     .$type<OrderStatus>()
                     .default('pending')
                     .notNull(),
  customerName:    text('customer_name').notNull(),
  customerEmail:   text('customer_email').notNull(),
  customerPhone:   text('customer_phone'),
  shippingAddress: jsonb('shipping_address').$type<ShippingAddress>().notNull(),
  items:           jsonb('items').$type<OrderItem[]>().notNull(),
  subtotal:        numeric('subtotal', { precision: 10, scale: 2 }).notNull(),  // USD
  total:           numeric('total',    { precision: 10, scale: 2 }).notNull(),  // GHS charged
  currency:        text('currency')
                     .$type<'GHS' | 'GBP' | 'USD' | 'CAD'>()
                     .notNull(),
  paymentMethod:   text('payment_method').$type<'card' | 'mobile_money'>(),
  amountPaid:      numeric('amount_paid', { precision: 10, scale: 2 }),
  gatewayData:     jsonb('gateway_data'),   // ExpressPay query result — audit log
},
(t) => [
  index('orders_created_at_idx').on(t.createdAt),
  index('orders_status_idx').on(t.status),
  index('orders_reference_idx').on(t.reference),
  index('orders_email_idx').on(t.customerEmail),
]);
