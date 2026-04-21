import type { Metadata }     from 'next';
import { sanityClient }       from '@/sanity/lib/client';
import { LEGAL_PAGE }         from '@/sanity/lib/queries';
import { LegalPageLayout }    from '@/components/legal/LegalPageLayout';

export const revalidate = 3600;

export const metadata: Metadata = {
  title:       "Shipping Info — Setor's Hub",
  description: "Delivery times, shipping rates, and how we get your order to you — wherever you are.",
};

export default async function ShippingPage() {
  const data = await sanityClient.fetch(LEGAL_PAGE, { id: 'shipping' }).catch(() => null);

  return (
    <LegalPageLayout
      title={data?.title ?? 'Shipping Info'}
      lastUpdated={data?.lastUpdated ?? null}
      body={data?.body ?? null}
      fallback={<ShippingFallback />}
    />
  );
}

function ShippingFallback() {
  return (
    <>
      <p>
        We ship Setor&apos;s products from Ghana to customers in Ghana, the United Kingdom,
        United States, Canada, and across Asia. Here is everything you need to know before
        placing your order.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Domestic Shipping — Ghana
      </h2>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li><strong>Standard delivery:</strong> 2–4 business days</li>
        <li><strong>Accra same-day:</strong> Available for select zones — contact us to confirm</li>
        <li><strong>Shipping cost:</strong> Calculated at checkout based on your location</li>
      </ul>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        International Shipping
      </h2>
      <ul className="list-disc pl-5 space-y-1 mt-2">
        <li><strong>United Kingdom:</strong> 7–14 business days</li>
        <li><strong>United States:</strong> 10–18 business days</li>
        <li><strong>Canada:</strong> 10–18 business days</li>
        <li><strong>Asia:</strong> 14–21 business days</li>
      </ul>
      <p className="mt-4">
        International delivery times are estimates. Delays due to customs clearance are outside
        our control. We package all products to comply with international food export standards.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Packaging
      </h2>
      <p>
        All products are vacuum-sealed and packaged in food-safe materials to preserve freshness
        during transit. Powdered fish is sealed in airtight pouches. Smoked and dried fish are
        wrapped and cushioned for international shipping.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Tracking
      </h2>
      <p>
        Once your order ships, you will receive a confirmation email with tracking information
        where available. For domestic orders within Ghana, our courier will contact you directly.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Customs &amp; Import Duties
      </h2>
      <p>
        International customers are responsible for any customs duties or import taxes applied
        by their country. We declare all shipments accurately and cannot mark packages as gifts
        to avoid fees.
      </p>

      <h2 className="font-display font-bold text-[var(--heading)] text-[1.35rem] mt-10 mb-3">
        Questions?
      </h2>
      <p>
        Contact us at <strong>setorshub@gmail.com</strong> before placing your order if you have
        specific questions about delivery to your area.
      </p>
    </>
  );
}
