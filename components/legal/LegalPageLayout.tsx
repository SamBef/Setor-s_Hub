import Link             from 'next/link';
import { SafePortableText } from '@/components/ui/SafePortableText';

interface LegalBlock {
  _type: string;
  [key: string]: unknown;
}

interface Props {
  title:       string;
  lastUpdated: string | null;
  body:        LegalBlock[] | null;
  fallback:    React.ReactNode;
}

export function LegalPageLayout({ title, lastUpdated, body, fallback }: Props) {
  const formatted = lastUpdated
    ? new Date(lastUpdated).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : null;

  return (
    <div className="bg-[var(--bg)] min-h-screen">

      {/* Header band */}
      <div className="bg-[#0B3D5E] pt-28 pb-16 px-5 text-center">
        <h1
          className="font-display font-extrabold text-white tracking-[-0.02em] leading-tight"
          style={{ fontSize: 'clamp(30px, 5vw, 54px)' }}
        >
          {title}
        </h1>
        {formatted && (
          <p className="font-sans text-[12px] text-white/50 mt-3 tracking-[0.06em] uppercase">
            Last updated: {formatted}
          </p>
        )}
      </div>

      {/* Wave */}
      <div className="leading-none -mt-px" aria-hidden="true">
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 40 }}>
          <path d="M0,24 C480,44 960,4 1440,24 L1440,0 L0,0Z" fill="#0B3D5E" />
        </svg>
      </div>

      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-14 sm:py-20">

        {body && body.length > 0 ? (
          <div className="
            prose prose-lg max-w-none
            prose-headings:font-display prose-headings:text-[var(--heading)] prose-headings:font-bold
            prose-h2:text-[1.35rem] prose-h2:mt-10 prose-h2:mb-3
            prose-h3:text-[1.1rem] prose-h3:mt-7 prose-h3:mb-2
            prose-p:font-sans prose-p:text-[var(--text)] prose-p:leading-[1.85] prose-p:text-[15px]
            prose-strong:text-[var(--heading)]
            prose-ul:font-sans prose-ul:text-[var(--text)] prose-ul:text-[15px]
            prose-li:leading-[1.75]
          ">
            <SafePortableText value={body} />
          </div>
        ) : (
          <div className="font-sans text-[var(--text)] leading-[1.85] text-[15px] space-y-5">
            {fallback}
          </div>
        )}

        <div className="mt-14 pt-8 border-t border-[var(--border)]">
          <Link
            href="/"
            className="font-sans text-[13px] text-[#2ABFA3] hover:underline underline-offset-2"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
