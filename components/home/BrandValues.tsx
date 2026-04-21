// Static section — no props needed. Copy lives here, not in the CMS.
// Sits between Fisherman stories and CTA banner.

const VALUES = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6"
           strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M20 4C11.16 4 4 11.16 4 20s7.16 16 16 16 16-7.16 16-16S28.84 4 20 4z" />
        <path d="M20 12v8l5 3" />
      </svg>
    ),
    headline: 'Traditionally Processed',
    body:     'Smoked over hardwood, dried by coastal winds, ground by hand. The same methods Ghana\'s fishing communities have trusted for generations.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6"
           strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M6 22c0-7.73 6.27-14 14-14s14 6.27 14 14" />
        <path d="M6 22c2 3 5 5 14 5s12-2 14-5" />
        <path d="M13 16c2-2 5-3 7-3s5 1 7 3" />
        <circle cx="20" cy="22" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
    headline: 'Sourced from the Coast',
    body:     'Every fish is caught from Ghana\'s Atlantic coastline. No factory farms. Traceable to a specific fishing community and a real person.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6"
           strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <rect x="6" y="8" width="28" height="24" rx="3" />
        <path d="M6 16h28" />
        <path d="M14 8v8" /><path d="M26 8v8" />
      </svg>
    ),
    headline: 'Ships Worldwide',
    body:     'Vacuum-sealed and packaged to maintain freshness for months. Delivered to Ghana, UK, US, Canada, and across Asia.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6"
           strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
        <path d="M20 6l3.09 8.26L32 14.27l-6 5.85 1.42 8.28L20 24.1l-7.42 4.3L14 20.12 8 14.27l8.91-.01z"/>
      </svg>
    ),
    headline: 'Premium Quality Only',
    body:     'We reject anything that doesn\'t meet our standard. Consistent flavour, consistent texture — every single pack.',
  },
];

export function BrandValues() {
  return (
    <section id="values" className="py-14 sm:py-20 bg-[var(--surface-2)]" aria-labelledby="values-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
              Why Setor&apos;s
            </span>
            <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
          </div>
          <h2
            id="values-heading"
            className="font-display font-bold text-[var(--heading)]"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            What We Stand For
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v, i) => (
            <div
              key={i}
              className="bg-[var(--surface)] rounded-[12px] p-6 border border-[var(--border)] shadow-[var(--card-shadow)]"
            >
              <div className="text-[#2ABFA3] mb-4">{v.icon}</div>
              <h3 className="font-serif text-[17px] text-[var(--heading)] mb-2 leading-snug">
                {v.headline}
              </h3>
              <p className="font-sans text-[13.5px] text-[var(--text-muted)] leading-relaxed">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
