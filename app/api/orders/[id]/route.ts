import { type NextRequest } from 'next/server';
import { getServerSession }  from 'next-auth';
import { authOptions }       from '@/lib/auth';
import { eq }                from 'drizzle-orm';
import { db }                from '@/db';
import { orders }            from '@/db/schema';
import type { OrderStatus }  from '@/db/schema';

const VALID_STATUSES: OrderStatus[] = ['received', 'processing', 'dispatched', 'delivered'];

interface Params { params: Promise<{ id: string }>; }

// PATCH /api/orders/[id] — update order status (admin only)
export async function PATCH(req: NextRequest, { params }: Params) {
  // Auth check — double guard (middleware is primary, this is defence in depth)
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body   = await req.json() as { status?: string };

  if (!body.status || !VALID_STATUSES.includes(body.status as OrderStatus)) {
    return Response.json({ error: 'Invalid status' }, { status: 400 });
  }

  await db
    .update(orders)
    .set({ status: body.status as OrderStatus })
    .where(eq(orders.id, id));

  return Response.json({ success: true });
}

// GET /api/orders/[id] — fetch single order (admin only)
export async function GET(_req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.id, id))
    .limit(1);

  if (!order) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(order);
}
