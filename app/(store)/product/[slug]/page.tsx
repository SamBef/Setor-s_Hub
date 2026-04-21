import type { Metadata }      from 'next';
import { notFound }            from 'next/navigation';
import Link                    from 'next/link';
import { sanityClient }        from '@/sanity/lib/client';
import { PRODUCT_BY_SLUG, ALL_PRODUCT_SLUGS } from '@/sanity/lib/queries';
import { ProductDetail }       from '@/components/store/ProductDetail';

export const revalidate = 60;

interface Props { params: Promise<{ slug: string }>; }

// ─── Static params — pre-build all product pages ──────────────────────────────
export async function generateStaticParams() {
  const slugs: { slug: string }[] = await sanityClient.fetch(ALL_PRODUCT_SLUGS).catch(() => []);
  return slugs.map(s => ({ slug: s.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product  = await sanityClient.fetch(PRODUCT_BY_SLUG, { slug }).catch(() => null);
  if (!product) return { title: 'Product not found' };
  return {
    title:       product.name,
    description: product.description ?? `Premium ${product.category} fish from Setor's Hub.`,
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = await sanityClient.fetch(PRODUCT_BY_SLUG, { slug }).catch(() => null);

  if (!product) notFound();

  return (
    <div className="bg-[var(--bg)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-sans text-[12.5px] text-[var(--text-muted)]">
            <li><Link href="/" className="hover:text-[#2ABFA3] transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/products" className="hover:text-[#2ABFA3] transition-colors">Products</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--text)]" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <ProductDetail product={product} />
      </div>
    </div>
  );
}
