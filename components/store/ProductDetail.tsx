'use client';

import { useState } from 'react';
import Image        from 'next/image';
import { Badge }    from '@/components/ui/Badge';

interface Product {
  _id:         string;
  name:        string;
  slug:        string;
  category:    'smoked' | 'dried' | 'powdered';
  description: string;
  basePrice:   number;
  inStock:     boolean;
  images:      string[];
}

interface Props {
  product: Product;
}

const CAT_BG: Record<string, string> = {
  smoked:   'linear-gradient(145deg, #3d1a08, #8B3A1A)',
  dried:    'linear-gradient(145deg, #4a3010, #B8850A)',
  powdered: 'linear-gradient(145deg, #0d3040, #2ABFA3)',
};

export function ProductDetail({ product }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);

  const displayPrice = product.basePrice.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const hasImages = product.images.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

      {/* ── Image gallery ─────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div
          className="relative aspect-square rounded-[12px] overflow-hidden"
          style={{ background: CAT_BG[product.category] ?? CAT_BG.smoked }}
        >
          {hasImages ? (
            <Image
              src={product.images[activeIdx]}
              alt={`${product.name} — image ${activeIdx + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full">
              <svg viewBox="0 0 80 36" width="96" fill="white" opacity="0.2" aria-hidden="true">
                <ellipse cx="42" cy="18" rx="28" ry="12"/>
                <path d="M14,18 L2,6 L6,18 L2,30 Z"/>
              </svg>
            </div>
          )}

          <div className="absolute top-3 left-3">
            <Badge variant="category" category={product.category} />
          </div>
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {product.images.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`View image ${i + 1}`}
                className={[
                  'relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-[8px] overflow-hidden border-2 transition-all',
                  i === activeIdx
                    ? 'border-[#2ABFA3]'
                    : 'border-[var(--border)] hover:border-[#2ABFA3]/50',
                ].join(' ')}
                style={{ background: CAT_BG[product.category] }}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Product info ──────────────────────────────────────────────────── */}
      <div className="py-2">
        <div className="mb-3">
          <Badge variant={product.inStock ? 'in-stock' : 'out-of-stock'}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </Badge>
        </div>

        <h1
          className="font-display font-bold text-[var(--heading)] leading-tight mb-4"
          style={{ fontSize: 'clamp(26px, 4vw, 40px)' }}
        >
          {product.name}
        </h1>

        {product.description && (
          <p className="font-sans text-[15px] text-[var(--text)] leading-relaxed mb-6">
            {product.description}
          </p>
        )}

        {/* Price */}
        <div className="mb-8 pb-6 border-b border-[var(--border)]">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-[11px] text-[var(--text-muted)] tracking-wide">GHS</span>
            <span
              className="font-sans font-medium text-[var(--heading)]"
              style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
            >
              GH₵{displayPrice}
            </span>
          </div>
        </div>

        {/* Contact to order CTA */}
        <a
          href="https://wa.me/233000000000"
          target="_blank"
          rel="noopener noreferrer"
          className={[
            'w-full flex items-center justify-center gap-2.5 font-sans text-[15px] font-semibold tracking-[0.04em] py-4 rounded-[6px] transition-all duration-200 active:scale-[.98]',
            product.inStock
              ? 'bg-[#2ABFA3] text-[#05253D] hover:bg-[#1da890]'
              : 'bg-[var(--border)] text-[var(--text-muted)] cursor-not-allowed pointer-events-none',
          ].join(' ')}
        >
          {product.inStock ? 'Order via WhatsApp' : 'Out of Stock'}
        </a>

        {/* Trust signals */}
        <div className="mt-6 space-y-2">
          {[
            'Vacuum-sealed. Stays fresh for months.',
            'Ships to Ghana, UK, US, Canada & Asia.',
            'Secure payment via ExpressPay.',
          ].map(text => (
            <div key={text} className="flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="none" stroke="#2ABFA3" strokeWidth="2"
                   strokeLinecap="round" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
                <polyline points="3 8 6 11 13 4"/>
              </svg>
              <span className="font-sans text-[12.5px] text-[var(--text-muted)]">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
