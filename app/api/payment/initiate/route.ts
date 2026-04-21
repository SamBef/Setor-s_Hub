import { type NextRequest } from 'next/server';
import { randomUUID }        from 'crypto';
import { serverSanityClient } from '@/sanity/lib/client';
import { expressPaySubmit }    from '@/lib/expresspay';
import { db }                  from '@/db';
import { orders }              from '@/db/schema';
import type { ShippingAddress, OrderItem } from '@/db/schema';

interface CartItem {
  productId: string;
  qty:       number;
}

async function getGHSRate(): Promise<number> {
  try {
    const apiKey = process.env.EXCHANGERATE_API_KEY;
    if (!apiKey) return 14;
    const res  = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/pair/USD/GHS`, { next: { revalidate: 3600 } });
    const data = await res.json() as { conversion_rate?: number };
    return data.conversion_rate ?? 14;
  } catch {
    return 14; // fallback
  }
}

function sanitizeText(s: unknown, max = 100): string {
  return String(s ?? '').replace(/[<>"'`]/g, '').trim().substring(0, max);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      cartItems:          CartItem[];
      customerFirstName:  string;
      customerLastName:   string;
      customerEmail:      string;
      customerPhone?:     string;
      displayCurrency?:   string;
      shippingAddress:    ShippingAddress;
    };

    const {
      cartItems,
      customerFirstName,
      customerLastName,
      customerEmail,
      customerPhone,
      shippingAddress,
    } = body;

    // 1. Validate cart — cap at 50 items to prevent Sanity/DB DoS
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return Response.json({ error: 'Cart is empty' }, { status: 400 });
    }
    if (cartItems.length > 50) {
      return Response.json({ error: 'Cart exceeds maximum allowed items' }, { status: 400 });
    }

    // 2. Validate email — RFC-5321 compatible surface check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!customerEmail || !emailRegex.test(customerEmail)) {
      return Response.json({ error: 'Valid email required' }, { status: 400 });
    }

    // 3. Sanitize all customer inputs — Rule 1 (never trust client)
    const firstName = sanitizeText(customerFirstName, 50);
    const lastName  = sanitizeText(customerLastName, 50);
    const email     = sanitizeText(customerEmail, 254);
    const phone     = sanitizeText(customerPhone, 20);

    const sanitizedAddress: ShippingAddress = {
      line1:      sanitizeText(shippingAddress?.line1, 200),
      line2:      sanitizeText(shippingAddress?.line2, 200) || undefined,
      city:       sanitizeText(shippingAddress?.city, 100),
      country:    sanitizeText(shippingAddress?.country, 100),
      postalCode: sanitizeText(shippingAddress?.postalCode, 20),
    };

    // 5. Sanitize cart items
    const sanitized = cartItems.map(item => ({
      productId: String(item.productId).replace(/[^a-zA-Z0-9\-_]/g, '').substring(0, 100),
      qty:       Math.max(1, Math.min(100, Math.floor(Number(item.qty)))),
    }));

    // 6. Fetch TRUE prices from Sanity — Rule 1
    const productIds = sanitized.map(i => i.productId);
    const products   = await serverSanityClient.fetch<
      Array<{ _id: string; basePrice: number; inStock: boolean; name: string; category: string; 'slug': string }>
    >(
      `*[_type == "product" && _id in $ids]{ _id, basePrice, inStock, name, category, "slug": slug.current }`,
      { ids: productIds }
    );

    // 7. Validate all products exist and are in stock
    for (const item of sanitized) {
      const product = products.find(p => p._id === item.productId);
      if (!product)         return Response.json({ error: 'Product not found' },                     { status: 400 });
      if (!product.inStock) return Response.json({ error: `${product.name} is out of stock` },       { status: 400 });
    }

    // 8. Server-side GHS rate — payment always in GHS — Rule 1
    const ghsRate = await getGHSRate();

    // 9. Calculate TRUE GHS total — client values completely ignored — Rule 1
    const orderItems: OrderItem[] = sanitized.map(item => {
      const product = products.find(p => p._id === item.productId)!;
      return {
        productId: item.productId,
        name:      product.name,
        category:  product.category as OrderItem['category'],
        qty:       item.qty,
        unitPrice: product.basePrice,
        currency:  'USD',
      };
    });

    const subtotalUSD = orderItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const totalGHS    = Math.round(subtotalUSD * ghsRate * 100) / 100;

    // 10. Generate unique order reference
    const reference = `SH-${randomUUID().replace(/-/g, '').substring(0, 16).toUpperCase()}`;

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

    // 11. Pre-store pending order in DB before redirect — Rule 2 (only webhook confirms)
    await db.insert(orders).values({
      reference,
      status:          'pending',
      customerName:    `${firstName} ${lastName}`,
      customerEmail:   email,
      customerPhone:   phone || null,
      shippingAddress: sanitizedAddress,
      items:           orderItems,
      subtotal:        String(subtotalUSD.toFixed(2)),
      total:           String(totalGHS.toFixed(2)),
      currency:        'GHS',
      gatewayData:     null,
    }).onConflictDoNothing({ target: orders.reference });

    // 12. Submit to ExpressPay
    const { checkoutUrl } = await expressPaySubmit({
      orderId:     reference,
      firstName,
      lastName,
      email,
      phone,
      amountGHS:   totalGHS,
      redirectUrl: `${siteUrl}/checkout/success?ref=${encodeURIComponent(reference)}`,
      ipnUrl:      `${siteUrl}/api/payment/webhook`,
    });

    return Response.json({ checkoutUrl, reference, totalGHS });

  } catch (err) {
    console.error('[payment/initiate]', err);
    return Response.json({ error: 'Payment could not be initiated. Please try again.' }, { status: 500 });
  }
}
