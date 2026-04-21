import type { Metadata }    from 'next';
import { getServerSession } from 'next-auth';
import { authOptions }      from '@/lib/auth';
import { redirect }         from 'next/navigation';
import { desc }             from 'drizzle-orm';
import { db }               from '@/db';
import { orders }           from '@/db/schema';
import { signOut }          from 'next-auth/react';

export const metadata: Metadata = {
  title:  'Orders Dashboard',
  robots: { index: false },
};

const STATUS_COLORS: Record<string, string> = {
  received:   'bg-[#FFF0E8] text-[#8B3A10]',
  processing: 'bg-[#E0F4EE] text-[#0F6E56]',
  dispatched: 'bg-[#EEF2FF] text-[#3730A3]',
  delivered:  'bg-[#F0FDF4] text-[#166534]',
};

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    redirect('/admin/login');
  }

  const allOrders = await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt))
    .catch(() => []);

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Top bar */}
      <header className="bg-[var(--surface)] border-b border-[var(--border)] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="font-display font-bold text-[18px] text-[#0B3D5E]">Setor&apos;s Hub</span>
          <div className="flex items-center gap-3">
            <span className="font-sans text-[12px] text-[var(--text-muted)] hidden sm:block">
              {session.user.email}
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Orders',  value: allOrders.length },
            { label: 'Received',      value: allOrders.filter(o => o.status === 'received').length },
            { label: 'Processing',    value: allOrders.filter(o => o.status === 'processing').length },
            { label: 'Dispatched',    value: allOrders.filter(o => o.status === 'dispatched').length },
          ].map(stat => (
            <div key={stat.label} className="bg-[var(--surface)] rounded-[10px] border border-[var(--border)] p-4">
              <p className="font-sans text-[11px] font-medium tracking-[0.1em] uppercase text-[var(--text-muted)] mb-1">
                {stat.label}
              </p>
              <p className="font-display font-bold text-2xl text-[var(--heading)]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Orders table */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[12px] overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border)]">
            <h2 className="font-serif text-lg text-[var(--heading)]">All Orders</h2>
          </div>

          {allOrders.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-serif text-xl text-[var(--heading)] mb-2">No orders yet.</p>
              <p className="font-sans text-[13.5px] text-[var(--text-muted)]">
                Orders appear here as soon as ExpressPay confirms payment.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                    {['Date', 'Customer', 'Items', 'Total', 'Method', 'Status'].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--text-muted)]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {allOrders.map(order => (
                    <tr key={order.id} className="hover:bg-[var(--overlay)] transition-colors">
                      <td className="px-4 py-3.5 font-sans text-[12.5px] text-[var(--text-muted)] whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleDateString('en-GB', {
                          day: 'numeric', month: 'short', year: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-sans text-[13px] font-medium text-[var(--text)]">{order.customerName}</p>
                        <p className="font-sans text-[11.5px] text-[var(--text-muted)]">{order.customerEmail}</p>
                      </td>
                      <td className="px-4 py-3.5 font-sans text-[12.5px] text-[var(--text-muted)]">
                        {(order.items as {name: string; qty: number}[])
                          .map(i => `${i.name} ×${i.qty}`)
                          .join(', ')
                          .substring(0, 40)}
                        {JSON.stringify(order.items).length > 40 ? '…' : ''}
                      </td>
                      <td className="px-4 py-3.5 font-sans text-[13px] font-medium text-[var(--heading)] whitespace-nowrap">
                        {order.currency} {Number(order.total).toFixed(2)}
                      </td>
                      <td className="px-4 py-3.5 font-sans text-[12px] text-[var(--text-muted)] capitalize whitespace-nowrap">
                        {order.paymentMethod?.replace('_', ' ') ?? '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center font-sans text-[11px] font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status] ?? ''}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: '/admin/login' })}
      className="font-sans text-[12.5px] text-[var(--text-muted)] hover:text-[#C0352A] transition-colors"
    >
      Sign out
    </button>
  );
}
