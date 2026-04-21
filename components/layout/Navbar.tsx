'use client';

import { useState, useEffect } from 'react';
import Link                    from 'next/link';
import { usePathname }         from 'next/navigation';

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
         strokeLinecap="round" className="w-5 h-5" aria-hidden="true">
      {open ? (
        <>
          <line x1="18" y1="6"  x2="6"  y2="18" />
          <line x1="6"  y1="6"  x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="3"  y1="6"  x2="21" y2="6"  />
          <line x1="3"  y1="12" x2="21" y2="12" />
          <line x1="3"  y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}

const navLinks = [
  { href: '/products', label: 'Shop'      },
  { href: '/story',    label: 'Our Story' },
  { href: '/#values',  label: 'About'     },
];

const NAV_H = 72;

interface NavbarProps {
  announcement?: string | null;
}

export function Navbar({ announcement }: NavbarProps) {
  const pathname = usePathname();
  const isHome   = pathname === '/';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [overDark,   setOverDark]   = useState(isHome);

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 12);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  useEffect(() => {
    function check() {
      const darkEls = document.querySelectorAll('[data-nav-theme="dark"]');
      let dark = false;
      darkEls.forEach(el => {
        const { top, bottom } = el.getBoundingClientRect();
        if (top < NAV_H && bottom > 0) dark = true;
      });
      setOverDark(dark);
    }
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const atHeroTop = isHome && !scrolled;
  const bg =
    atHeroTop && overDark ? 'bg-transparent' :
    scrolled   && overDark ? 'bg-[#0B3D5E]/90 backdrop-blur-md shadow-sm' :
                             'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#D4F0E8]';

  const white    = overDark && (atHeroTop || scrolled);
  const txt      = white ? 'text-white'          : 'text-[#0B3D5E]';
  const hoverTxt = white ? 'hover:text-white/70' : 'hover:text-[#2ABFA3]';
  const hoverBg  = white ? 'hover:bg-white/10'   : 'hover:bg-[#D4F0E8]';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}>

        {announcement && (
          <div className="w-full bg-[#0B3D5E] py-1.5 px-4 text-center">
            <p className="font-sans text-[11.5px] text-white/80 tracking-[0.06em]">
              {announcement}
            </p>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[70px]">

            {/* Brand name */}
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`font-display font-bold text-[18px] tracking-tight transition-colors duration-200 ${txt}`}
              aria-label="Setor's Hub — Home"
            >
              Setor&apos;s Hub
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`font-sans text-[13.5px] font-medium tracking-[0.04em] transition-colors duration-200 ${txt} ${hoverTxt}`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Shop CTA + hamburger */}
            <div className="flex items-center gap-2">
              <Link
                href="/products"
                className="hidden md:inline-flex items-center justify-center bg-[#2ABFA3] text-[#05253D] font-sans text-[13px] font-semibold tracking-[0.04em] px-4 py-2 rounded-[6px] hover:bg-[#1da890] transition-colors"
              >
                Shop Now
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(o => !o)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-colors duration-200 touch-manipulation select-none ${hoverBg} ${txt}`}
              >
                <HamburgerIcon open={mobileOpen} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed top-0 right-0 bottom-0 z-[55] w-72 bg-white md:hidden flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#D4F0E8]">
          <span className="font-display font-bold text-[17px] text-[#0B3D5E]">Setor&apos;s Hub</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#D4F0E8] text-[#0B3D5E] transition-colors"
          >
            <HamburgerIcon open={true} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-8 gap-1" aria-label="Mobile navigation">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="font-sans text-[15px] font-medium text-[#0B3D5E] py-3 px-3 rounded-lg hover:bg-[#D4F0E8] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-6 mt-auto pb-8 border-t border-[#D4F0E8] pt-4">
          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="w-full flex items-center justify-center bg-[#2ABFA3] text-[#05253D] font-sans text-[14px] font-semibold tracking-[0.04em] py-3 rounded-[6px] hover:bg-[#1da890] transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </>
  );
}
