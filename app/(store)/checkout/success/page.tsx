// UI only — no order logic here.
// Rule 2: Orders are created exclusively from the ExpressPay webhook.
// This page shows "processing" regardless — the redirect URL is user-controlled.

import type { Metadata } from 'next';
import Link               from 'next/link';

export const metadata: Metadata = {
  title:  'Order Received',
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="bg-[var(--bg)] min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-20">

        {/* Animated checkmark */}
        <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-[#E0F4EE] dark:bg-[#2ABFA3]/10 flex items-center justify-center">
          <svg
            viewBox="0 0 40 40"
            fill="none"
            stroke="#2ABFA3"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-10 h-10"
            aria-hidden="true"
          >
            <polyline points="8 20 16 28 32 12" />
          </svg>
        </div>

        <h1
          className="font-display font-bold text-[var(--heading)] mb-4"
          style={{ fontSize: 'clamp(26px, 4vw, 36px)' }}
        >
          Order Received
        </h1>

        <p className="font-sans text-[15px] text-[var(--text)] leading-relaxed mb-3">
          Your payment is being confirmed. This usually takes a few seconds.
        </p>

        <p className="font-sans text-[13.5px] text-[var(--text-muted)] leading-relaxed mb-10">
          You&apos;ll receive an email confirmation once your order is verified.
          No need to stay on this page.
        </p>

        {/* Trust strip */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-5 mb-8 text-left space-y-3">
          {[
            'Order confirmation sent to your email.',
            'Setor\'s team will prepare your order.',
            'You\'ll be notified when it ships.',
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#E0F4EE] dark:bg-[#2ABFA3]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="font-sans text-[10px] font-bold text-[#2ABFA3]">{i + 1}</span>
              </div>
              <p className="font-sans text-[13px] text-[var(--text)]">{text}</p>
            </div>
          ))}
        </div>

        <Link
          href="/products"
          className="inline-flex items-center justify-center bg-[#0B3D5E] text-white font-sans text-[14px] font-medium tracking-[0.04em] px-8 py-3.5 rounded-[6px] hover:bg-[#0d4d76] transition-colors dark:bg-[#2ABFA3] dark:text-[#05253D] dark:hover:bg-[#1da890]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
