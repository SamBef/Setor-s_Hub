'use client';

import { useState } from 'react';
import type { ShippingAddress } from '@/db/schema';

interface ExpressPayButtonProps {
  formData: {
    firstName:  string;
    lastName:   string;
    email:      string;
    phone:      string;
    address1:   string;
    address2:   string;
    city:       string;
    country:    string;
    postalCode: string;
  };
}

export function ExpressPayButton({ formData }: ExpressPayButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  async function handlePay() {
    setLoading(true);
    setError(null);

    const shippingAddress: ShippingAddress = {
      line1:      formData.address1,
      line2:      formData.address2 || undefined,
      city:       formData.city,
      country:    formData.country,
      postalCode: formData.postalCode,
    };

    try {
      const res  = await fetch('/api/payment/initiate', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          customerFirstName: formData.firstName,
          customerLastName:  formData.lastName,
          customerEmail:     formData.email,
          customerPhone:     formData.phone,
          shippingAddress,
        }),
      });

      const data = await res.json() as { checkoutUrl?: string; error?: string };

      if (!res.ok || !data.checkoutUrl) {
        setError(data.error ?? 'Payment could not be initiated. Please try again.');
        setLoading(false);
        return;
      }

      window.location.href = data.checkoutUrl;

    } catch {
      setError('Network error. Check your connection and try again.');
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      {error && (
        <p role="alert" className="font-sans text-[12.5px] text-[#C0352A] text-center px-2">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handlePay}
        disabled={loading}
        className={[
          'w-full flex items-center justify-center gap-2.5',
          'font-sans text-[15px] font-semibold tracking-[0.04em]',
          'py-4 rounded-[6px] transition-all duration-200 active:scale-[.98]',
          loading
            ? 'bg-[var(--border)] text-[var(--text-muted)] cursor-not-allowed'
            : 'bg-[#2ABFA3] text-[#05253D] hover:bg-[#1da890]',
        ].join(' ')}
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-[#05253D] border-t-transparent rounded-full animate-spin" aria-hidden="true" />
            Redirecting to payment…
          </>
        ) : (
          <>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" className="w-5 h-5" aria-hidden="true">
              <rect x="1" y="4" width="18" height="13" rx="2" />
              <path d="M1 9h18" />
            </svg>
            Proceed to Payment
          </>
        )}
      </button>

      <p className="font-sans text-[11.5px] text-[var(--text-muted)] text-center leading-relaxed">
        Secured by ExpressPay Ghana. MTN Mobile Money, Vodafone Cash and Visa/Mastercard accepted.
      </p>
    </div>
  );
}
