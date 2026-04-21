'use client';

import { useState } from 'react';
import { ExpressPayButton } from './ExpressPayButton';

interface FormState {
  firstName:   string;
  lastName:    string;
  email:       string;
  phone:       string;
  address1:    string;
  address2:    string;
  city:        string;
  country:     string;
  postalCode:  string;
}

const INITIAL: FormState = {
  firstName: '', lastName: '', email: '', phone: '',
  address1: '', address2: '', city: '', country: 'Ghana', postalCode: '',
};

const COUNTRIES = [
  'Ghana', 'United Kingdom', 'United States', 'Canada',
  'Singapore', 'Japan', 'Australia', 'Other',
];

function Field({
  label, id, type = 'text', value, onChange, required = false,
  placeholder = '', autoComplete = '', error = '',
}: {
  label: string; id: keyof FormState; type?: string;
  value: string; onChange: (id: keyof FormState, v: string) => void;
  required?: boolean; placeholder?: string; autoComplete?: string; error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-sans text-[12.5px] font-medium text-[var(--text)]">
        {label}{required && <span className="text-[#C0352A] ml-0.5">*</span>}
      </label>
      <input
        id={id} name={id} type={type} value={value}
        onChange={e => onChange(id, e.target.value)}
        required={required} placeholder={placeholder} autoComplete={autoComplete}
        aria-invalid={!!error}
        className={[
          'h-11 px-3.5 rounded-[6px] border bg-[var(--input-bg)] font-sans text-[14px]',
          'text-[var(--text)] placeholder:text-[var(--text-muted)]',
          'focus:outline-none focus:ring-1 focus:ring-[#2ABFA3]/30 transition-colors',
          error
            ? 'border-[#C0352A] focus:border-[#C0352A]'
            : 'border-[var(--input-border)] focus:border-[#2ABFA3]',
        ].join(' ')}
      />
      {error && <p className="font-sans text-[11.5px] text-[#C0352A]">{error}</p>}
    </div>
  );
}

export function CheckoutForm() {
  const [form, setForm]     = useState<FormState>(INITIAL);
  const [step, setStep]     = useState<'details' | 'payment'>('details');
  const [errors, setErrors] = useState<Partial<FormState>>({});

  function update(id: keyof FormState, value: string) {
    setForm(f => ({ ...f, [id]: value }));
    setErrors(e => ({ ...e, [id]: '' }));
  }

  function validate(): boolean {
    const errs: Partial<FormState> = {};
    if (!form.firstName.trim())    errs.firstName = 'Required';
    if (!form.lastName.trim())     errs.lastName  = 'Required';
    if (!form.email.includes('@')) errs.email     = 'Valid email required';
    if (!form.address1.trim())     errs.address1  = 'Required';
    if (!form.city.trim())         errs.city      = 'Required';
    if (!form.country)             errs.country   = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleContinue(e: { preventDefault(): void }) {
    e.preventDefault();
    if (validate()) setStep('payment');
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Steps */}
      <div className="flex items-center gap-3 mb-8">
        {(['details', 'payment'] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className={[
              'w-7 h-7 rounded-full flex items-center justify-center font-sans text-[12px] font-bold',
              step === s || (s === 'details' && step === 'payment')
                ? 'bg-[#2ABFA3] text-[#05253D]'
                : 'bg-[var(--border)] text-[var(--text-muted)]',
            ].join(' ')}>
              {i + 1}
            </div>
            <span className="font-sans text-[13px] font-medium text-[var(--text)] capitalize">{s}</span>
            {i < 1 && <div className="w-8 h-[1px] bg-[var(--border)]" />}
          </div>
        ))}
      </div>

      {step === 'details' && (
        <form onSubmit={handleContinue} noValidate className="space-y-5">
          <h2 className="font-serif text-xl text-[var(--heading)] mb-6">Delivery Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="First name" id="firstName" value={form.firstName} onChange={update} required autoComplete="given-name"  error={errors.firstName ?? ''} />
            <Field label="Last name"  id="lastName"  value={form.lastName}  onChange={update} required autoComplete="family-name" error={errors.lastName  ?? ''} />
          </div>

          <Field label="Email address" id="email" type="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@example.com" error={errors.email ?? ''} />
          <Field label="Phone number (optional)" id="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" placeholder="+233 24 000 0000" />

          <div className="border-t border-[var(--border)] pt-5">
            <h3 className="font-serif text-[17px] text-[var(--heading)] mb-4">Shipping Address</h3>
            <div className="space-y-4">
              <Field label="Address line 1" id="address1" value={form.address1} onChange={update} required autoComplete="address-line1" error={errors.address1 ?? ''} />
              <Field label="Address line 2 (optional)" id="address2" value={form.address2} onChange={update} autoComplete="address-line2" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="City" id="city" value={form.city} onChange={update} required autoComplete="address-level2" error={errors.city ?? ''} />
                <Field label="Postal / ZIP code" id="postalCode" value={form.postalCode} onChange={update} autoComplete="postal-code" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="country" className="font-sans text-[12.5px] font-medium text-[var(--text)]">
                  Country<span className="text-[#C0352A] ml-0.5">*</span>
                </label>
                <select
                  id="country" value={form.country}
                  onChange={e => update('country', e.target.value)}
                  className="h-11 px-3.5 rounded-[6px] border border-[var(--input-border)] bg-[var(--input-bg)] font-sans text-[14px] text-[var(--text)] focus:outline-none focus:border-[#2ABFA3] focus:ring-1 focus:ring-[#2ABFA3]/30 transition-colors"
                >
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#0B3D5E] text-white font-sans text-[14px] font-semibold tracking-[0.04em] rounded-[6px] hover:bg-[#0d4d76] transition-colors active:scale-[.98]"
          >
            Continue to Payment
          </button>
        </form>
      )}

      {step === 'payment' && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => setStep('details')}
            className="font-sans text-[13px] text-[var(--text-muted)] hover:text-[var(--text)] flex items-center gap-1.5 transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                 strokeLinecap="round" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M10 12L6 8l4-4"/>
            </svg>
            Edit details
          </button>

          <div className="bg-[var(--surface-2)] rounded-[8px] px-4 py-3 space-y-1">
            <p className="font-sans text-[12.5px] text-[var(--text-muted)]">Delivering to</p>
            <p className="font-sans text-[13.5px] text-[var(--text)] font-medium">
              {form.firstName} {form.lastName}
            </p>
            <p className="font-sans text-[13px] text-[var(--text-muted)]">
              {form.address1}{form.address2 ? `, ${form.address2}` : ''},{' '}
              {form.city}, {form.country}
            </p>
          </div>

          <ExpressPayButton formData={form} />
        </div>
      )}
    </div>
  );
}
