import { revalidatePath } from 'next/cache';
import { NextRequest } from 'next/server';
import { parseBody }      from 'next-sanity/webhook';

// Sanity webhook → triggers ISR revalidation when Setor publishes content.
// Payload is verified via HMAC before revalidating.

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature } = await parseBody(
      req,
      process.env.SANITY_WEBHOOK_SECRET
    );

    if (!isValidSignature) {
      return new Response('Invalid signature', { status: 401 });
    }

    // Revalidate all content-dependent pages
    revalidatePath('/', 'page');
    revalidatePath('/products', 'page');
    revalidatePath('/product/[slug]', 'page');

    return Response.json({ revalidated: true, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('[revalidate]', err);
    return new Response('Revalidation failed', { status: 500 });
  }
}
