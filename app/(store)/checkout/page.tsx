import type { Metadata }  from 'next';
import { CheckoutForm }   from '@/components/checkout/CheckoutForm';

export const metadata: Metadata = {
  title:  'Checkout',
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="bg-[var(--bg)] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
              Secure Checkout
            </span>
          </div>
          <h1
            className="font-display font-bold text-[var(--heading)]"
            style={{ fontSize: 'clamp(26px, 3.5vw, 38px)' }}
          >
            Complete Your Order
          </h1>
        </div>

        <CheckoutForm />
      </div>
    </div>
  );
}
