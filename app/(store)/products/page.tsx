import type { Metadata } from 'next';
import { sanityClient }   from '@/sanity/lib/client';
import { ALL_PRODUCTS }   from '@/sanity/lib/queries';
import { ProductGrid }    from '@/components/store/ProductGrid';

export const revalidate = 60;

export const metadata: Metadata = {
  title:       'Shop All Products',
  description: 'Browse our full range of smoked, dried, and powdered fish from Ghana\'s coast.',
};

export default async function ProductsPage() {
  const products = await sanityClient.fetch(ALL_PRODUCTS).catch(() => []);

  return (
    <div className="bg-[var(--bg)] min-h-screen">
      {/* Page header */}
      <div className="bg-[var(--surface)] border-b border-[var(--border)] pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
              All Products
            </span>
          </div>
          <h1
            className="font-display font-bold text-[var(--heading)]"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            The Full Collection
          </h1>
          <p className="font-sans text-[var(--text-muted)] mt-2"
             style={{ fontSize: 'clamp(14px, 1.6vw, 16px)' }}>
            Smoked, dried, and powdered — sourced from Ghana&apos;s coastline.
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
