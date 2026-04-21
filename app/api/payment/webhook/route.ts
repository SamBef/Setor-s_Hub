import { eq, and } from 'drizzle-orm';
import { db }       from '@/db';
import { orders }   from '@/db/schema';
import { expressPayQuery } from '@/lib/expresspay';
import { sendOrderConfirmation, sendAdminNotification } from '@/lib/email';

// ExpressPay IPN — fires when payment completes (success or failure).
// Rule 2: This is the ONLY place orders are confirmed. The redirect URL is UI-only.
// Rule 5: Always return 200 — ExpressPay retries on non-200.

export async function POST(req: Request) {
  try {
    // 1. Parse URL-encoded IPN body
    const raw  = await req.text();
    const form = new URLSearchParams(raw);

    const token   = form.get('token')    ?? '';
    const orderId = form.get('order-id') ?? '';
    const result  = Number(form.get('result') ?? '0');

    // Only process successful payments
    if (result !== 1 || !token || !orderId) {
      return new Response('OK', { status: 200 }); // Rule 5
    }

    // 2. Verify with ExpressPay — query their API to confirm authenticity
    const verification = await expressPayQuery(token);

    if (verification.result !== 1 || verification.orderId !== orderId) {
      console.error('[webhook] ExpressPay verification mismatch', { orderId, verification });
      return new Response('OK', { status: 200 }); // Rule 5 — still 200
    }

    // 3. Find the pending order — idempotency: only update if still pending
    const [order] = await db
      .select()
      .from(orders)
      .where(and(eq(orders.reference, orderId), eq(orders.status, 'pending')))
      .limit(1);

    if (!order) {
      // Already processed or never existed — return 200 to stop retries
      return new Response('OK', { status: 200 });
    }

    // 4. Confirm the order — mark as received
    await db.update(orders)
      .set({
        status:      'received',
        amountPaid:  order.total,
        gatewayData: { token, result: verification.result, resultText: verification.resultText },
      })
      .where(and(eq(orders.reference, orderId), eq(orders.status, 'pending')));

    // 5. Send emails — Rule 8: failures must never crash the payment flow
    await Promise.allSettled([
      sendOrderConfirmation(order.customerEmail, {
        customerName:    order.customerName,
        items:           (order.items as Array<{ name: string; qty: number; unitPrice: number; currency: string }>).map(i => ({
          name:      i.name,
          qty:       i.qty,
          unitPrice: i.unitPrice,
          currency:  i.currency,
        })),
        shippingAddress: order.shippingAddress as {
          line1: string; line2?: string; city: string; country: string; postalCode: string;
        },
      }),
      sendAdminNotification(process.env.ADMIN_NOTIFICATION_EMAIL ?? '', {
        customerName:  order.customerName,
        customerEmail: order.customerEmail,
        items:         (order.items as Array<{ name: string; qty: number }>).map(i => ({
          name: i.name,
          qty:  i.qty,
        })),
      }),
    ]);

    return new Response('OK', { status: 200 });

  } catch (err) {
    console.error('[webhook] ExpressPay IPN error', err);
    return new Response('OK', { status: 200 }); // Rule 5 — always 200
  }
}
