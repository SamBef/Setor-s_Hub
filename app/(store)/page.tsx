import type { Metadata }               from 'next';
import { sanityClient }                 from '@/sanity/lib/client';
import { HERO_CONTENT, FEATURED_PRODUCTS, FISHERMAN_STORIES } from '@/sanity/lib/queries';
import { HeroParallax }                 from '@/components/parallax/HeroParallax';
import { ProductGrid }                  from '@/components/store/ProductGrid';
import { FishermanStorySection }        from '@/components/home/FishermanStorySection';
import { BrandValues }                  from '@/components/home/BrandValues';
import { CTABanner }                    from '@/components/home/CTABanner';

export const revalidate = 60; // ISR — 60 second fallback; Sanity webhook handles instant updates

export const metadata: Metadata = {
  title:       "Setor's Hub — Premium Processed Fish from Ghana",
  description: "Smoked, dried, and powdered fish from Ghana's coastal communities. Ships to Ghana, UK, US, Canada and Asia.",
};

export default async function HomePage() {
  const [hero, products, stories] = await Promise.all([
    sanityClient.fetch(HERO_CONTENT).catch(() => null),
    sanityClient.fetch(FEATURED_PRODUCTS).catch(() => []),
    sanityClient.fetch(FISHERMAN_STORIES).catch(() => []),
  ]);

  const fallbackHero = {
    tagline:     "From Ghana's Coastline to Your Table",
    headline:    'Premium Fish, Processed with Care',
    subheadline: 'Smoked, dried, and powdered using traditional methods. Sourced from Ghana\'s fishing communities and shipped worldwide.',
    ctaText:         'Shop the Collection',
    backgroundImage: null,
  };

  return (
    <>
      {/* ── Feature 4: Parallax hero ────────────────────────────────────── */}
      <HeroParallax hero={hero ?? fallbackHero} />

      {/* ── Featured products ────────────────────────────────────────────── */}
      {products.length > 0 && (
        <section id="featured" className="py-12 sm:py-16 bg-[var(--bg)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
                  <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
                    This Week&apos;s Selection
                  </span>
                </div>
                <h2 className="font-display font-bold text-[var(--heading)]"
                    style={{ fontSize: 'clamp(24px, 3.5vw, 36px)' }}>
                  Featured Products
                </h2>
              </div>
              <a
                href="/products"
                className="font-sans text-[13px] font-medium text-[#2ABFA3] hover:underline underline-offset-2 flex-shrink-0"
              >
                View all →
              </a>
            </div>
            <ProductGrid products={products} />
          </div>
        </section>
      )}

      {/* ── Feature 5: Fisherman stories ────────────────────────────────── */}
      <div className="below-fold">
        <FishermanStorySection stories={stories} />
      </div>

      {/* ── Brand values ─────────────────────────────────────────────────── */}
      <div className="below-fold">
        <BrandValues />
      </div>

      {/* ── CTA banner ───────────────────────────────────────────────────── */}
      <div className="below-fold">
        <CTABanner />
      </div>
    </>
  );
}
