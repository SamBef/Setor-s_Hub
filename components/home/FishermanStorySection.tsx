import Image from 'next/image';
import Link  from 'next/link';

interface FishermanStory {
  _id:         string;
  name:        string;
  location:    string;
  yearsActive?: number;
  quote:       string;
  portrait:    string;
}

interface FishermanStorySectionProps {
  stories: FishermanStory[];
}

export function FishermanStorySection({ stories }: FishermanStorySectionProps) {
  if (!stories || stories.length === 0) return null;

  return (
    <section id="fishermen" className="py-14 sm:py-20 bg-[var(--bg)]" aria-labelledby="fishermen-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-[#2ABFA3]">
              The People Behind the Fish
            </span>
            <span className="w-8 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
          </div>
          <h2
            id="fishermen-heading"
            className="font-display font-bold text-[var(--heading)] mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            The Fishermen
          </h2>
          <p className="font-sans text-[var(--text-muted)] max-w-[480px] mx-auto leading-relaxed"
             style={{ fontSize: 'clamp(14px, 1.8vw, 16px)' }}>
            Every product traces back to a person, a boat, and a stretch of water they know by heart.
          </p>
        </div>

        {/* Stories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {stories.map((story, i) => (
            <FishermanCard key={story._id} story={story} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/fishermen"
            className="inline-flex items-center gap-2 border border-[#2ABFA3] text-[#2ABFA3] font-sans text-[13.5px] font-medium tracking-[0.04em] px-7 py-[11px] rounded-[6px] hover:bg-[#2ABFA3] hover:text-[#05253D] transition-colors active:scale-[.97]"
          >
            Meet All the Fishermen
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function FishermanCard({ story, index }: { story: FishermanStory; index: number }) {
  return (
    <article
      className="group relative bg-[var(--surface)] rounded-[12px] overflow-hidden border border-[var(--border)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow duration-300"
      aria-label={`Story of ${story.name}`}
    >
      {/* Portrait */}
      <div className="relative h-52 sm:h-56 overflow-hidden bg-gradient-to-b from-[#0B3D5E] to-[#05253D]">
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
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05253D]/70 via-transparent to-transparent" />

        {/* Years badge */}
        {story.yearsActive && (
          <div className="absolute top-3 right-3 bg-[#2ABFA3]/90 backdrop-blur-sm text-[#05253D] font-sans text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {story.yearsActive} yrs
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-5 py-5">
        <div className="mb-3">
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
        </div>

        {/* Quote */}
        <blockquote className="border-l-2 border-[#2ABFA3] pl-3 mt-3">
          <p className="font-sans text-[13.5px] text-[var(--text)] leading-relaxed italic">
            &ldquo;{story.quote}&rdquo;
          </p>
        </blockquote>
      </div>
    </article>
  );
}
