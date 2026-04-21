import type { Metadata }     from 'next';
import { sanityClient }       from '@/sanity/lib/client';
import { LEGAL_PAGE }         from '@/sanity/lib/queries';
import { LegalPageLayout }    from '@/components/legal/LegalPageLayout';

export const revalidate = 3600;

export const metadata: Metadata = {
  title:       "Privacy Policy — Setor's Hub",
  description: "How Setor's Hub collects, uses, and protects your personal information.",
  robots:      'noindex',
};

export default async function PrivacyPage() {
  const data = await sanityClient.fetch(LEGAL_PAGE, { id: 'privacy' }).catch(() => null);

  return (
    <LegalPageLayout
      title={data?.title ?? 'Privacy Policy'}
      lastUpdated={data?.lastUpdated ?? null}
      body={data?.body ?? null}
      fallback={<PrivacyFallback />}
    />
  );
}

function PrivacyFallback() {
  return (
    <>
      <p>
        At Setor&apos;s Hub, your privacy is important to us. This policy explains what personal
        information we collect, how we use it, and how we keep it safe.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        1. Information We Collect
      </h2>
      <p>When you place an order, we collect:</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>Your name, email address, and phone number</li>
        <li>Your shipping address</li>
        <li>Payment details (processed securely by ExpressPay — we never store card numbers)</li>
        <li>Your IP address and browser type (for security and fraud prevention)</li>
      </ul>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>To process and fulfil your order</li>
        <li>To send you order confirmation and shipping updates</li>
        <li>To respond to your questions or complaints</li>
        <li>To improve our website and customer experience</li>
      </ul>
      <p className="mt-4">
        We do <strong>not</strong> sell, rent, or share your personal information with third parties
        for marketing purposes.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        3. Payment Security
      </h2>
      <p>
        All payments are handled by <strong>ExpressPay</strong>, a PCI-DSS compliant payment processor.
        Your card details are encrypted and never stored on our servers.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        4. Cookies
      </h2>
      <p>
        We use session cookies to keep your cart active during your visit. No tracking or advertising
        cookies are used. Your cart is cleared when you close your browser tab.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        5. Data Retention
      </h2>
      <p>
        Order records are retained for up to 7 years for accounting and legal compliance. You may
        request deletion of your personal data at any time by contacting us.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        6. Your Rights
      </h2>
      <p>You have the right to:</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data (subject to legal obligations)</li>
        <li>Withdraw consent for marketing communications at any time</li>
      </ul>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        7. Contact
      </h2>
      <p>
        For any privacy-related questions, please contact us at{' '}
        <strong>setorshub@gmail.com</strong>. We aim to respond within 2 business days.
      </p>
    </>
  );
}
