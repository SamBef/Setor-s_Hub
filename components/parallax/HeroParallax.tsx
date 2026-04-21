'use client';

import { useRef, useState, useEffect }         from 'react';
import { LazyMotion, domAnimation, m,
         useScroll, useTransform }             from 'framer-motion';
import Image                                    from 'next/image';
import Link                                     from 'next/link';
import { FishSilhouettes }                      from './FishSilhouettes';
import { RippleCircles }                        from './RippleCircles';

interface HeroContent {
  tagline:          string;
  headline:         string;
  subheadline:      string;
  ctaText:          string;
  backgroundImage?: string | null;
}

interface HeroParallaxProps {
  hero: HeroContent;
}

// SSR-safe mobile detection — avoids hydration mismatch
function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return mobile;
}

export function HeroParallax({ hero }: HeroParallaxProps) {
  const ref    = useRef<HTMLElement>(null);
  const mobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY  = useTransform(scrollYProgress, [0, 1], ['0%', mobile ? '15%' : '35%']);
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', mobile ? '6%'  : '16%']);

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={ref}
        data-nav-theme="dark"
        className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
        aria-label="Hero section"
      >
        {/* ── Layer 1 — Ocean background ──────────────────────────────── */}
        <m.div
          style={{ y: bgY }}
          className="absolute inset-0 z-0 parallax-layer"
          aria-hidden="true"
        >
          {hero.backgroundImage ? (
            <Image
              src={hero.backgroundImage}
              alt=""
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-[#05253D] via-[#0B3D5E] to-[#157a6e]" />
          )}
          <div className="absolute inset-0 bg-[rgba(5,37,61,0.48)]" />
        </m.div>

        {/* ── Layer 2 — Fish + ripples (mid) ──────────────────────────── */}
        <m.div
          style={{ y: midY }}
          className="absolute inset-0 z-10 pointer-events-none parallax-layer"
          aria-hidden="true"
        >
          {!hero.backgroundImage && <FishSilhouettes />}
          {!hero.backgroundImage && <RippleCircles />}
        </m.div>

        {/* ── Layer 3 — Foreground content (static) ───────────────────── */}
        <div className="relative z-20 text-center px-5 max-w-[720px] mx-auto">
          {hero.tagline && (
            <div className="flex items-center justify-center gap-2 mb-5">
              <span className="w-5 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
              <p className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#7FD9C6]">
                {hero.tagline}
              </p>
              <span className="w-5 h-[1.5px] bg-[#2ABFA3]" aria-hidden="true" />
            </div>
          )}

          <h1
            className="font-display font-extrabold text-white leading-[1.02] tracking-[0.01em] mb-5"
            style={{ fontSize: 'clamp(40px, 8vw, 88px)' }}
          >
            {hero.headline}
          </h1>

          <p
            className="font-sans text-white/70 leading-[1.78] mb-9 max-w-[500px] mx-auto tracking-[0.015em]"
            style={{ fontSize: 'clamp(14px, 2vw, 18px)' }}
          >
            {hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-[#2ABFA3] text-[#05253D] font-sans text-[14px] font-semibold tracking-[0.04em] px-8 py-[14px] rounded-[6px] hover:bg-[#1da890] transition-colors active:scale-[.97]"
            >
              {hero.ctaText || 'Shop the Collection'}
            </Link>
            <Link
              href="/story"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-white border border-white/30 font-sans text-[14px] font-medium px-7 py-[13px] rounded-[6px] hover:bg-white/[0.07] transition-colors active:scale-[.97]"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* ── Wave bridge — MANDATORY ──────────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 leading-none z-30" aria-hidden="true">
          <svg
            viewBox="0 0 1440 60"
            preserveAspectRatio="none"
            style={{ display: 'block', width: '100%', height: 60 }}
          >
            <path
              d="M0,38 C360,60 720,8 1080,42 C1260,58 1380,24 1440,36 L1440,60 L0,60Z"
              fill="var(--bg)"
            />
          </svg>
        </div>
      </section>
    </LazyMotion>
  );
}
