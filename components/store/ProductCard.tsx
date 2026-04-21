'use client';

import Image  from 'next/image';
import Link   from 'next/link';
import { Badge } from '@/components/ui/Badge';

export interface ProductCardData {
  _id:       string;
  name:      string;
  slug:      string;
  category:  'smoked' | 'dried' | 'powdered';
  basePrice: number;
  inStock:   boolean;
  image:     string | null;
}

const CAT_BG: Record<string, string> = {
  smoked:   'linear-gradient(145deg, #3d1a08, #8B3A1A)',
  dried:    'linear-gradient(145deg, #4a3010, #B8850A)',
  powdered: 'linear-gradient(145deg, #0d3040, #2ABFA3)',
};

interface Props {
  product:   ProductCardData;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: Props) {
  const displayPrice = product.basePrice.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block bg-[var(--surface)] rounded-[10px] border border-[var(--border)] overflow-hidden card-hover shadow-[var(--card-shadow)] hover:border-[#2ABFA3] focus-visible:outline-2 focus-visible:outline-[#2ABFA3]"
      aria-label={`${product.name} — GH₵${displayPrice}`}
    >
      {/* Image area */}
      <div
        className="relative h-[188px] overflow-hidden flex items-center justify-center"
        style={{ background: CAT_BG[product.category] ?? CAT_BG.smoked }}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-[1.04] transition-transform duration-400"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            priority={priority}
          />
        ) : (
          <svg viewBox="0 0 80 36" width="64" fill="white" opacity="0.2" aria-hidden="true">
            <ellipse cx="42" cy="18" rx="28" ry="12"/>
            <path d="M14,18 L2,6 L6,18 L2,30 Z"/>
            <circle cx="58" cy="15" r="2.5" fill="rgba(5,37,61,0.4)" stroke="none"/>
          </svg>
        )}

        <div className="absolute top-2.5 left-2.5">
          <Badge variant="category" category={product.category} />
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="out-of-stock">Out of Stock</Badge>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="font-serif text-[17px] text-[var(--heading)] leading-snug mb-3 line-clamp-2 group-hover:text-[#2ABFA3] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-between gap-2">
          <span className="font-sans text-[15px] font-medium text-[var(--text)]">
            <span className="text-[12px] text-[var(--text-muted)] mr-0.5">GH₵</span>
            {displayPrice}
          </span>

          <span className="font-sans text-[12px] font-medium tracking-[0.04em] px-3.5 py-2 rounded-[5px] bg-[#0B3D5E] text-white">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
