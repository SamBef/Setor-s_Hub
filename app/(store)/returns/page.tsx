import type { Metadata }     from 'next';
import { sanityClient }       from '@/sanity/lib/client';
import { LEGAL_PAGE }         from '@/sanity/lib/queries';
import { LegalPageLayout }    from '@/components/legal/LegalPageLayout';

export const revalidate = 3600;

export const metadata: Metadata = {
  title:       "Returns Policy — Setor's Hub",
  description: "Our returns and refunds policy — what qualifies, how to request one, and what to expect.",
};

export default async function ReturnsPage() {
  const data = await sanityClient.fetch(LEGAL_PAGE, { id: 'returns' }).catch(() => null);

  return (
    <LegalPageLayout
      title={data?.title ?? 'Returns Policy'}
      lastUpdated={data?.lastUpdated ?? null}
      body={data?.body ?? null}
      fallback={<ReturnsFallback />}
    />
  );
}

function ReturnsFallback() {
  return (
    <>
      <p>
        Because our products are perishable food items, our returns policy is specific. Please read
        carefully before placing your order.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Food Safety &amp; Returns
      </h2>
      <p>
        Due to the nature of processed food products, we <strong>cannot accept returns</strong> once
        an order has been delivered, unless the item arrives damaged, spoiled, or is the wrong product.
        This policy exists to protect both you and other customers.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        When You Qualify for a Refund or Replacement
      </h2>
      <p>You are eligible for a full refund or free replacement if:</p>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li>Your order arrives visibly damaged or the packaging is broken</li>
        <li>The product shows signs of spoilage upon arrival</li>
        <li>You received the wrong product</li>
        <li>Your order did not arrive within 30 days of the estimated delivery date</li>
      </ul>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        How to Request a Refund
      </h2>
      <ol className="list-decimal pl-5 space-y-2 mt-2">
        <li>
          Email us at <strong>setorshub@gmail.com</strong> within <strong>48 hours</strong> of
          receiving your order.
        </li>
        <li>
          Include your order reference number, a description of the issue, and at least one
          clear photo of the product and packaging.
        </li>
        <li>
          We will review your request within 2 business days and respond with next steps.
        </li>
      </ol>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Refund Processing
      </h2>
      <p>
        Approved refunds are returned to your original payment method within 5–10 business days,
        depending on your bank or mobile money provider. We will notify you by email when the
        refund has been issued.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Cancellations
      </h2>
      <p>
        Orders can be cancelled for a full refund within <strong>12 hours</strong> of being placed,
        provided they have not yet been dispatched. Email us immediately at{' '}
        <strong>setorshub@gmail.com</strong> with your order number.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Contact
      </h2>
      <p>
        For any concerns about your order, reach us at <strong>setorshub@gmail.com</strong>. We
        are committed to making sure every customer is satisfied.
      </p>
    </>
  );
}
