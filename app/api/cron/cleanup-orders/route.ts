import { timingSafeEqual } from 'crypto';
import { lt, eq, and }     from 'drizzle-orm';
import { db }              from '@/db';
import { orders }          from '@/db/schema';

// Deletes pending orders older than 2 hours.
// Vercel invokes this via GET with Authorization: Bearer <CRON_SECRET>.
// An attacker cannot trigger this without the secret — worst case they get a 401.

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[cron] CRON_SECRET is not set');
    return new Response('Server misconfiguration', { status: 500 });
  }

  // Constant-time comparison prevents timing attacks on the secret
  const auth     = req.headers.get('authorization') ?? '';
  const provided = Buffer.from(auth.replace('Bearer ', ''));
  const expected = Buffer.from(secret);

  const match =
    provided.length === expected.length &&
    timingSafeEqual(provided, expected);

  if (!match) {
    return new Response('Unauthorized', { status: 401 });
  }

  const cutoff = new Date(Date.now() - 2 * 60 * 60 * 1000); // 2 hours ago

  const result = await db
    .delete(orders)
    .where(
      and(
        eq(orders.status, 'pending'),
        lt(orders.createdAt, cutoff),
      ),
    )
    .returning({ id: orders.id });

  console.log(`[cron] Cleaned up ${result.length} stale pending orders`);

  return Response.json({ deleted: result.length, cutoff: cutoff.toISOString() });
}
