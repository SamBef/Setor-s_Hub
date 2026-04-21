# DESIGN SYSTEM
## Setor's Hub MVP

> Coastal. Minimal. Confident. Professional.

---

## Brand Identity

**Logo:**
- "Setor's" — Playfair Display, deep crimson `#C0352A` with teal outline `#2ABFA3`
- "HUB" — DM Sans 900, stamp black `#1A1A1A`, letter-spacing 4px

---

## Colour Tokens

```css
/* styles/globals.css */
@layer base {
  :root {
    --color-navy:  #0B3D5E;  /* Primary buttons, nav, headings */
    --color-teal:  #2ABFA3;  /* Highlights, hover states */
    --color-red:   #C0352A;  /* Logo accent — sparingly */
    --color-abyss: #05253D;  /* Body text */
    --color-foam:  #E0F4EE;  /* Section backgrounds */
    --color-sand:  #F5F0E8;  /* Page background */
    --color-tide:  #D4F0E8;  /* Card borders, dividers */
    --color-mist:  #8BA8B8;  /* Meta/secondary text */
    --color-coral: #E8764A;  /* Urgency — use sparingly */
    --color-black: #1A1A1A;  /* Logo HUB text */
  }
}
```

---

## Typography

### Font Stack

```css
font-family: 'Playfair Display', Georgia, serif;   /* Display / H1 */
font-family: 'DM Serif Display', Georgia, serif;   /* H2 / H3 */
font-family: 'DM Sans', system-ui, sans-serif;     /* Body / UI */
```

### Google Fonts Import

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=DM+Serif+Display&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
```

### Type Scale

| Role | Font | Size | Weight | Colour |
|---|---|---|---|---|
| Hero display | Playfair Display | clamp(46px, 8vw, 88px) | 800 | White |
| H1 | Playfair Display | clamp(32px, 5vw, 56px) | 700 | --navy |
| H2 | DM Serif Display | clamp(24px, 4vw, 40px) | 400 | --navy |
| H3 | DM Serif Display | 20px | 400 | --navy |
| Body large | DM Sans | 18px | 400 | --abyss |
| Body | DM Sans | 16px | 400 | --abyss |
| Meta | DM Sans | 13–14px | 400 | --mist |
| Price | DM Sans | 22px | 500 | --abyss |

---

## Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:  '#0B3D5E',
        teal:  '#2ABFA3',
        red:   '#C0352A',
        abyss: '#05253D',
        foam:  '#E0F4EE',
        sand:  '#F5F0E8',
        tide:  '#D4F0E8',
        mist:  '#8BA8B8',
        coral: '#E8764A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif:   ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
};

export default config;
```

---

## Product Card

```
┌────────────────────────────┐
│                            │
│      [Product Image]       │  ← 188px tall, category gradient background
│                            │
├────────────────────────────┤
│                            │
│ Premium Smoked Tilapia     │  ← DM Serif Display 17px, --navy
│                            │
│ GH₵ 123.25    [Add +]      │  ← price left · button right
└────────────────────────────┘
```

Clean — no origin tag, no weight, no fisherman attribution on the card.

**Hover:** `translateY(-6px)` · `box-shadow: 0 16px 40px rgba(11,61,94,.12)` · border → `--teal`

### Category Backgrounds

```typescript
const CAT_BG = {
  smoked:   'linear-gradient(145deg, #3d1a08, #8B3A1A)',
  dried:    'linear-gradient(145deg, #4a3010, #B8850A)',
  powdered: 'linear-gradient(145deg, #0d3040, #2ABFA3)',
};
```

---

## Product Detail Page

```
┌─────────────────────────────────────────────┐
│                                             │
│  [Img 1] [Img 2] [Img 3] [Img 4]           │  ← Scrollable image gallery
│                                             │
│  Premium Smoked Tilapia                     │  ← Playfair Display, --navy
│                                             │
│  Traditionally smoked over hardwood,        │  ← DM Sans 16px, --abyss
│  sourced from Ghana's coastal communities.  │
│                                             │
│  GH₵ 123.25                                 │  ← DM Sans 26px 500, --abyss
│                                             │
│  [        Add to Cart        ]              │  ← Full-width teal button
│                                             │
└─────────────────────────────────────────────┘
```

**This page contains:** image gallery · name · description · price · Add to Cart
**This page does NOT contain:** weight · origin tag · fisherman story
The fisherman story belongs on the homepage where it has space and context.

---

## Buttons

```tsx
// Primary — deep ocean
<button className="bg-navy text-white px-7 py-[13px] rounded-[6px]
                   font-sans text-[14px] font-medium tracking-[0.04em]
                   transition-colors hover:bg-[#0d4d76] active:scale-[.97]">
  {children}
</button>

// Teal CTA — homepage and detail page
<button className="bg-teal text-abyss px-8 py-[14px] rounded-[6px]
                   font-sans text-[15px] font-semibold tracking-[0.03em]
                   transition-colors hover:bg-[#1da890]">
  {children}
</button>

// Ghost — on dark backgrounds
<button className="bg-transparent text-white px-7 py-[12px] rounded-[6px]
                   border-[1.5px] border-white/30 font-sans text-[14px]
                   font-medium transition-all hover:bg-white/[0.07]">
  {children}
</button>

// Outline — on light backgrounds
<button className="bg-transparent text-navy px-7 py-[12px] rounded-[6px]
                   border-[1.5px] border-navy font-sans text-[14px]
                   font-medium transition-all hover:bg-foam">
  {children}
</button>
```

---

## Stock Badges

```tsx
// In Stock
<span className="font-sans text-[11px] font-medium px-[10px] py-[3px]
                 rounded-full bg-foam text-[#0F6E56]">In Stock</span>

// Out of Stock
<span className="font-sans text-[11px] font-medium px-[10px] py-[3px]
                 rounded-full bg-[#FAECE7] text-[#712B13]">Out of Stock</span>

// Best Seller
<span className="font-sans text-[11px] font-medium px-[10px] py-[3px]
                 rounded-full bg-[#FFF0E8] text-[#8B3A10]">Best Seller</span>
```

---

## Parallax Hero — Intentional Architecture

The parallax is the emotional core of the entire site. It is not decoration.
It is the first thing every visitor sees. Three layers. Each with a purpose.
**Never skip it. Never simplify to a fade.**

### The Three Layers

```
LAYER 1 — OCEAN BACKGROUND         (slowest — 0.35x scroll speed)
  Purpose  : Immersion — the visitor feels like they are at the coast
  Content  : Full-viewport deep ocean gradient OR client-uploaded photo
             from heroContent.backgroundImage in Sanity
  Overlay  : rgba(5, 37, 61, 0.45) — dark tint keeps text readable
  Effect   : As the visitor scrolls, the ocean rises slowly

LAYER 2 — MID LAYER                 (medium — 0.16x scroll speed)
  Purpose  : Life — the ocean has things in it
  Content  : SVG fish silhouettes at varying sizes and opacities
             Animated ripple circles (CSS keyframes — not JS)
             Optional client-uploaded transparent PNG from heroContent.parallaxMidImage
  Effect   : Fish drift at a different speed to the ocean, creating depth

LAYER 3 — FOREGROUND CONTENT        (static — no transform)
  Purpose  : Clarity — the brand speaks
  Content  : Teal tagline (uppercase · tracked · 11px)
             Playfair Display headline (white · 800 · clamp sized)
             DM Sans subheadline (white 68% opacity)
             Teal primary CTA + ghost secondary CTA
  Effect   : Content stays anchored — the world moves around it
```

### The Wave Bridge — Mandatory

At the bottom of the hero, an SVG wave transitions from dark ocean to sandy-white page.
**Never use a gradient or hard edge here.**

```tsx
<div className="absolute bottom-0 left-0 right-0 leading-none z-30">
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none"
       style={{ display: 'block', width: '100%', height: 60 }}>
    <path d="M0,38 C360,60 720,8 1080,42 C1260,58 1380,24 1440,36 L1440,60 L0,60Z"
          fill="#F5F0E8" /> {/* --color-sand */}
  </svg>
</div>
```

### Framer Motion Implementation

```tsx
// components/parallax/HeroParallax.tsx
'use client';
import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef }                           from 'react';

export function HeroParallax({ hero }: { hero: HeroContent }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY  = useTransform(scrollYProgress, [0, 1], ['0%', '35%']); // Layer 1
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']); // Layer 2
  // Layer 3 content uses no transform — scrolls naturally

  return (
    <section ref={ref} className="relative h-screen overflow-hidden
                                   flex items-center justify-center">
      {/* Layer 1 — Ocean */}
      <motion.div style={{ y: bgY }}
                  className="absolute inset-0 z-0"
                  aria-hidden="true">
        {hero.backgroundImage
          ? <img src={hero.backgroundImage} alt=""
                 className="w-full h-full object-cover" />
          : <div className="w-full h-full bg-gradient-to-b
                            from-abyss via-navy to-[#157a6e]" />
        }
        <div className="absolute inset-0 bg-[rgba(5,37,61,0.45)]" />
      </motion.div>

      {/* Layer 2 — Fish silhouettes + ripples */}
      <motion.div style={{ y: midY }}
                  className="absolute inset-0 z-10 pointer-events-none"
                  aria-hidden="true">
        <FishSilhouettes />
        <RippleCircles />
        {hero.parallaxMidImage && (
          <img src={hero.parallaxMidImage} alt=""
               className="absolute bottom-20 left-1/2 -translate-x-1/2 opacity-20 w-64" />
        )}
      </motion.div>

      {/* Layer 3 — Content */}
      <div className="relative z-20 text-center px-5 max-w-[720px]">
        <div className="flex items-center justify-center gap-2 mb-5">
          <span className="w-5 h-[1.5px] bg-teal" />
          <p className="font-sans text-[10px] font-medium tracking-[0.15em]
                        uppercase text-[#7FD9C6]">{hero.tagline}</p>
          <span className="w-5 h-[1.5px] bg-teal" />
        </div>
        <h1 className="font-display text-[clamp(46px,8vw,88px)] font-extrabold
                        text-white leading-[1.02] tracking-[-0.025em] mb-5">
          {hero.headline}
        </h1>
        <p className="font-sans text-[clamp(15px,2vw,18px)] text-white/[0.68]
                       leading-[1.78] mb-9 max-w-[500px] mx-auto">
          {hero.subheadline}
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a href="/products" className="btn-teal">{hero.ctaText}</a>
          <a href="#story"    className="btn-ghost-white">Our Story</a>
        </div>
      </div>

      {/* Wave bridge — mandatory */}
      <div className="absolute bottom-0 left-0 right-0 leading-none z-30">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 60 }}>
          <path d="M0,38 C360,60 720,8 1080,42 C1260,58 1380,24 1440,36 L1440,60 L0,60Z"
                fill="#F5F0E8" />
        </svg>
      </div>
    </section>
  );
}
```

**Performance notes:**
- Use `transform: translateY()` only — never `top` or `margin`
- GPU-composited — no layout reflow
- Reduce speeds on mobile: `bgY → 15%` · `midY → 6%`
- `will-change: transform` only on the two motion divs

---

## Responsive Breakpoints

```
default → grid-cols-1   (mobile, single column)
sm      → grid-cols-2   (640px+, tablets)
lg      → grid-cols-3   (1024px+, laptops)
xl      → grid-cols-4   (1280px+, desktops)
```

---

## Tone of Voice

| Write | Not |
|---|---|
| "Premium Smoked Tilapia" | "Amazing Smoked Fish!" |
| "From the waters of Cape Coast" | "Locally sourced" |
| "Ships worldwide. Packed to last." | "We deliver everywhere!" |
| "Traditionally smoked over hardwood." | "Made the old way!" |

Short sentences. Specific origins. Confident. Never exclamatory.

---

*StackLab Technology Solutions · SL-MVP-2026-SH · April 2026*
