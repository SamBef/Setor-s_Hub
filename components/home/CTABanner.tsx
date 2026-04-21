import Link from 'next/link';

export function CTABanner() {
  return (
    <section
      data-nav-theme="dark"
      className="relative py-14 sm:py-18 overflow-hidden bg-[#0B3D5E] dark:bg-[#05253D]"
      aria-label="Call to action"
    >
      {/* Decorative wave top */}
      <div className="absolute top-0 left-0 right-0 leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 48 }}>
          <path
            d="M0,24 C360,48 720,0 1080,30 C1260,44 1380,12 1440,20 L1440,0 L0,0Z"
            fill="var(--bg)"
          />
        </svg>
      </div>

      {/* Decorative fish marks */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 80 36" width="60" height="27" fill="white" opacity="0.04"
             className="absolute top-12 left-[8%] rotate-12">
          <ellipse cx="42" cy="18" rx="28" ry="12"/>
          <path d="M14,18 L2,6 L6,18 L2,30 Z"/>
        </svg>
        <svg viewBox="0 0 80 36" width="90" height="41" fill="white" opacity="0.04"
             className="absolute bottom-12 right-[10%] -rotate-6 scale-x-[-1]">
          <ellipse cx="42" cy="18" rx="28" ry="12"/>
          <path d="M14,18 L2,6 L6,18 L2,30 Z"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
          <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
            Ready to Order?
          </span>
          <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
        </div>

        <h2
          className="font-display font-bold text-white mb-5 leading-tight"
          style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
        >
          Premium Fish, Delivered to Your Door
        </h2>

        <p className="font-sans text-white/65 leading-relaxed mb-10 max-w-[480px] mx-auto"
           style={{ fontSize: 'clamp(14px, 1.8vw, 17px)' }}>
          Smoked. Dried. Powdered. Packed and shipped worldwide from Ghana&apos;s coastline.
          Pay in your currency — GHS, GBP, USD, or CAD.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#2ABFA3] text-[#05253D] font-sans text-[14px] font-semibold tracking-[0.04em] px-8 py-[14px] rounded-[6px] hover:bg-[#1da890] transition-colors active:scale-[.97]"
          >
            Shop the Collection
          </Link>
          <a
            href="#fishermen"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-white border border-white/25 font-sans text-[14px] font-medium px-7 py-[13px] rounded-[6px] hover:bg-white/[0.07] transition-colors active:scale-[.97]"
          >
            Meet the Fishermen
          </a>
        </div>

        {/* Trust strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {[
            { label: 'Ghana · UK · US · CA · Asia' },
            { label: 'MTN Mobile Money accepted' },
            { label: 'Visa / Mastercard accepted' },
          ].map(({ label }) => (
            <div key={label} className="flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="#2ABFA3" className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true">
                <path d="M8 0L9.8 5.4H16L10.9 8.7L12.7 14.1L8 10.8L3.3 14.1L5.1 8.7L0 5.4H6.2Z"/>
              </svg>
              <span className="font-sans text-[12px] text-white/60 whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 48 }}>
          <path
            d="M0,24 C360,0 720,48 1080,18 C1260,4 1380,36 1440,28 L1440,48 L0,48Z"
            fill="var(--bg)"
          />
        </svg>
      </div>
    </section>
  );
}
