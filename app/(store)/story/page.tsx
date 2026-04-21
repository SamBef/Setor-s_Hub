import type { Metadata }    from 'next';
import Image                  from 'next/image';
import Link                   from 'next/link';
import { sanityClient }       from '@/sanity/lib/client';
import { OUR_STORY }          from '@/sanity/lib/queries';
import { SafePortableText }   from '@/components/ui/SafePortableText';

export const revalidate = 60;

export const metadata: Metadata = {
  title:       "Our Story — Setor's Hub",
  description: "Meet Setor — the woman behind the fish. Her journey, her craft, and her commitment to bringing Ghana's finest processed fish to the world.",
};

interface GalleryImage {
  url:     string;
  caption: string | null;
}

interface StoryData {
  headline:     string;
  tagline:      string | null;
  intro:        string;
  clientImage:  string;
  storyBody:    { _type: string; [key: string]: unknown }[] | null;
  galleryImages: GalleryImage[] | null;
  closingQuote: string | null;
}

export default async function OurStoryPage() {
  const story: StoryData | null = await sanityClient.fetch(OUR_STORY).catch(() => null);

  // Fallback if Sanity content not yet added
  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] pt-20">
        <div className="text-center px-6">
          <p className="font-serif text-2xl text-[var(--heading)] mb-3">Coming Soon</p>
          <p className="font-sans text-[14px] text-[var(--text-muted)] mb-8">
            This page is being prepared. Check back shortly.
          </p>
          <Link href="/" className="font-sans text-[13px] text-[#2ABFA3] hover:underline underline-offset-2">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const gallery = story.galleryImages?.filter(g => g.url) ?? [];

  return (
    <div className="bg-[var(--bg)] min-h-screen">

      {/* ── Hero band ──────────────────────────────────────────────────────── */}
      <div className="bg-[#0B3D5E] pt-28 pb-20 px-5 text-center">
        {story.tagline && (
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            <p className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#7FD9C6]">
              {story.tagline}
            </p>
            <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
          </div>
        )}
        <h1
          className="font-display font-extrabold text-white leading-tight tracking-[-0.02em]"
          style={{ fontSize: 'clamp(36px, 7vw, 72px)' }}
        >
          {story.headline}
        </h1>
      </div>

      {/* SVG wave */}
      <div className="leading-none -mt-px" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 48 }}>
          <path d="M0,28 C360,50 1080,0 1440,28 L1440,0 L0,0Z" fill="#0B3D5E" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-24">

        {/* ── Portrait + intro ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 sm:mb-28">

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={story.clientImage}
                alt="Setor — founder of Setor's Hub"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 90vw, 45vw"
              />
              {/* Teal accent frame */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 3px rgba(42,191,163,0.25)' }}
              />
            </div>
            {/* Decorative offset block */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl -z-10"
              style={{ background: 'linear-gradient(135deg, #2ABFA3, #0B3D5E)' }}
              aria-hidden="true"
            />
          </div>

          {/* Intro text */}
          <div>
            <p
              className="font-serif text-[var(--heading)] leading-[1.75] mb-6"
              style={{ fontSize: 'clamp(17px, 2.2vw, 21px)' }}
            >
              {story.intro}
            </p>
            <div className="w-12 h-[2px] bg-[#2ABFA3]" aria-hidden="true" />
          </div>
        </div>

        {/* ── Full story body ───────────────────────────────────────────────── */}
        {story.storyBody && story.storyBody.length > 0 && (
          <div className="max-w-2xl mx-auto mb-20 sm:mb-28
                          prose prose-lg
                          prose-headings:font-display prose-headings:text-[var(--heading)]
                          prose-p:font-sans prose-p:text-[var(--text)] prose-p:leading-[1.85]
                          prose-strong:text-[var(--heading)]">
            <SafePortableText value={story.storyBody} />
          </div>
        )}

        {/* ── Closing quote ─────────────────────────────────────────────────── */}
        {story.closingQuote && (
          <div className="max-w-3xl mx-auto text-center mb-20 sm:mb-28 px-4">
            <span className="block font-sans text-5xl text-[#2ABFA3] leading-none mb-4 select-none"
                  aria-hidden="true">&ldquo;</span>
            <p
              className="font-display font-bold text-[var(--heading)] leading-snug tracking-[-0.01em]"
              style={{ fontSize: 'clamp(22px, 3.5vw, 36px)' }}
            >
              {story.closingQuote}
            </p>
            <span className="block font-sans text-5xl text-[#2ABFA3] leading-none mt-4 select-none"
                  aria-hidden="true">&rdquo;</span>
          </div>
        )}

        {/* ── Gallery ───────────────────────────────────────────────────────── */}
        {gallery.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
              <h2 className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
                Behind the Scenes
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {gallery.map((img, i) => (
                <figure
                  key={i}
                  className={[
                    'relative overflow-hidden rounded-xl group',
                    // Make every 7th image (0-indexed: 6) span 2 cols for visual rhythm
                    i === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-square',
                  ].join(' ')}
                >
                  <Image
                    src={img.url}
                    alt={img.caption ?? `Setor at work — photo ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                  />
                  {img.caption && (
                    <figcaption className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-sans text-[11px] text-white/90">{img.caption}</p>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <div className="mt-20 sm:mt-28 text-center border-t border-[var(--border)] pt-16">
          <p className="font-serif text-[var(--heading)] mb-6"
             style={{ fontSize: 'clamp(18px, 2.5vw, 24px)' }}>
            Now that you know the story — taste the craft.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#2ABFA3] text-[#05253D] font-sans text-[14px] font-semibold tracking-[0.04em] px-8 py-[14px] rounded-[6px] hover:bg-[#1da890] transition-colors active:scale-[.97]"
          >
            Shop the Collection
          </Link>
        </div>

      </div>
    </div>
  );
}
