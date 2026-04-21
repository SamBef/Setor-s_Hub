import type { Metadata } from 'next';
import Image              from 'next/image';
import Link               from 'next/link';
import { sanityClient }   from '@/sanity/lib/client';
import { FISHERMAN_STORIES } from '@/sanity/lib/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title:       "The Fishermen — Setor's Hub",
  description: "Meet the fishermen behind every product. The people, the boats, and the stretches of water they know by heart.",
};

interface FishermanStory {
  _id:          string;
  name:         string;
  location:     string;
  yearsActive?: number;
  quote:        string;
  portrait:     string | null;
}

export default async function FishermenPage() {
  const stories: FishermanStory[] = await sanityClient
    .fetch(FISHERMAN_STORIES)
    .catch(() => []);

  return (
    <div className="bg-[var(--bg)] min-h-screen">

      {/* Header band */}
      <div className="bg-[#0B3D5E] pt-28 pb-20 px-5 text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
          <p className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#7FD9C6]">
            The People Behind the Fish
          </p>
          <span className="w-6 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
        </div>
        <h1
          className="font-display font-extrabold text-white leading-tight tracking-[0.01em]"
          style={{ fontSize: 'clamp(36px, 7vw, 72px)' }}
        >
          The Fishermen
        </h1>
        <p className="font-sans text-white/60 mt-5 max-w-[480px] mx-auto leading-relaxed"
           style={{ fontSize: 'clamp(14px, 1.8vw, 16px)' }}>
          Every product traces back to a person, a boat, and a stretch of water they know by heart.
        </p>
      </div>

      {/* Wave */}
      <div className="leading-none -mt-px" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 48 }}>
          <path d="M0,28 C360,50 1080,0 1440,28 L1440,0 L0,0Z" fill="#0B3D5E" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

        {stories.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-xl text-[var(--heading)] mb-3">Coming Soon</p>
            <p className="font-sans text-[14px] text-[var(--text-muted)] mb-8">
              Fisherman stories are being added. Check back shortly.
            </p>
            <Link href="/" className="font-sans text-[13px] text-[#2ABFA3] hover:underline underline-offset-2">
              ← Back to home
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {stories.map((story, i) => (
                <FishermanCard key={story._id} story={story} index={i} />
              ))}
            </div>

            {/* CTA */}
            <div className="mt-20 text-center border-t border-[var(--border)] pt-16">
              <p className="font-serif text-[var(--heading)] mb-6"
                 style={{ fontSize: 'clamp(17px, 2.2vw, 22px)' }}>
                Taste the craft these fishermen make possible.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#2ABFA3] text-[#05253D] font-sans text-[14px] font-semibold tracking-[0.04em] px-8 py-[14px] rounded-[6px] hover:bg-[#1da890] transition-colors active:scale-[.97]"
              >
                Shop the Collection
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FishermanCard({ story, index }: { story: FishermanStory; index: number }) {
  return (
    <article
      className="group bg-[var(--surface)] rounded-[12px] overflow-hidden border border-[var(--border)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-300"
      aria-label={`Story of ${story.name}`}
    >
      {/* Portrait */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-b from-[#0B3D5E] to-[#05253D]">
        {story.portrait && (
          <Image
            src={story.portrait}
            alt={`Portrait of ${story.name}`}
            fill
            className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index < 3}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05253D]/70 via-transparent to-transparent" />
        {story.yearsActive && (
          <div className="absolute top-3 right-3 bg-[#2ABFA3]/90 backdrop-blur-sm text-[#05253D] font-sans text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {story.yearsActive} yrs
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-5 py-5">
        <h3 className="font-serif text-[18px] text-[var(--heading)] leading-snug">
          {story.name}
        </h3>
        <p className="font-sans text-[12px] text-[#2ABFA3] tracking-[0.06em] mt-0.5 flex items-center gap-1">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
               className="w-3 h-3 flex-shrink-0" aria-hidden="true">
            <path d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5S12.5 9.75 12.5 6c0-2.49-2.01-4.5-4.5-4.5z"/>
            <circle cx="8" cy="6" r="1.5"/>
          </svg>
          {story.location}
        </p>

        <blockquote className="border-l-2 border-[#2ABFA3] pl-3 mt-4">
          <p className="font-sans text-[13.5px] text-[var(--text)] leading-relaxed italic">
            &ldquo;{story.quote}&rdquo;
          </p>
        </blockquote>
      </div>
    </article>
  );
}
