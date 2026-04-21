import Link              from 'next/link';
import { sanityClient }  from '@/sanity/lib/client';
import { SITE_SETTINGS } from '@/sanity/lib/queries';

const FALLBACK_SHOP_LINKS = [
  { href: '/products?cat=smoked',   label: 'Smoked Fish'   },
  { href: '/products?cat=dried',    label: 'Dried Fish'    },
  { href: '/products?cat=powdered', label: 'Powdered Fish' },
];

const aboutLinks = [
  { href: '/story',     label: 'Our Story'    },
  { href: '/#values',   label: "Why Setor's"  },
  { href: '/fishermen', label: 'The Fishermen' },
];

const infoLinks = [
  { href: '/privacy',  label: 'Privacy Policy' },
  { href: '/shipping', label: 'Shipping Info'   },
  { href: '/returns',  label: 'Returns'         },
];

interface SocialLink { platform: string; url: string; }
interface ShopLink   { href: string; label: string; }

export async function Footer() {
  const settings = await sanityClient.fetch(SITE_SETTINGS).catch(() => null);
  const socials: SocialLink[] = settings?.socialLinks ?? [];
  const shopLinks: ShopLink[] = settings?.footerShopLinks?.length
    ? settings.footerShopLinks
    : FALLBACK_SHOP_LINKS;

  const instagram = socials.find(s => s.platform?.toLowerCase().includes('instagram'))?.url ?? '#';
  const facebook  = socials.find(s => s.platform?.toLowerCase().includes('facebook'))?.url  ?? '#';
  const whatsapp  = socials.find(s => s.platform?.toLowerCase().includes('whatsapp'))?.url  ?? '#';

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)]">
      <div className="overflow-hidden leading-none -mt-1">
        <svg viewBox="0 0 1440 32" preserveAspectRatio="none"
             style={{ display: 'block', width: '100%', height: 32 }}>
          <path
            d="M0,16 C360,32 720,0 1080,18 C1260,28 1380,8 1440,14 L1440,0 L0,0Z"
            fill="var(--bg)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display font-bold text-[20px] text-[#0B3D5E] mb-4">Setor&apos;s Hub</p>
            <p className="font-sans text-[13.5px] leading-relaxed text-[var(--text-muted)] max-w-[220px]">
              Premium processed fish from Ghana&apos;s coastal communities.
              Smoked, dried, and powdered — packed to travel the world.
            </p>
            <div className="flex gap-3 mt-5">
              <SocialLink href={instagram} label="Instagram" icon="instagram" />
              <SocialLink href={facebook}  label="Facebook"  icon="facebook"  />
              <SocialLink href={whatsapp}  label="WhatsApp"  icon="whatsapp"  />
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="font-sans text-[13.5px] text-[var(--text)] hover:text-[#2ABFA3] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)] mb-4">
              About
            </h4>
            <ul className="space-y-2.5">
              {aboutLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="font-sans text-[13.5px] text-[var(--text)] hover:text-[#2ABFA3] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)] mb-4">
              Information
            </h4>
            <ul className="space-y-2.5 mb-6">
              {infoLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="font-sans text-[13.5px] text-[var(--text)] hover:text-[#2ABFA3] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="font-sans text-[12px] text-[var(--text-muted)] leading-relaxed">
              Ships to Ghana, UK, US,<br />Canada &amp; Asia.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-[12px] text-[var(--text-muted)] text-center sm:text-left">
            © {year} Setor&apos;s Hub. All rights reserved.
          </p>
          <p className="font-sans text-[12px] text-[var(--text-muted)]">
            Built by{' '}
            <span className="text-[#2ABFA3] font-medium">StackLab</span>
            {' '}· Accra, Ghana
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      rel="noopener noreferrer"
      target="_blank"
      className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] hover:text-[#2ABFA3] hover:border-[#2ABFA3] transition-colors"
    >
      {icon === 'instagram' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="5" fill="none"/>
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>
      )}
      {icon === 'facebook' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
        </svg>
      )}
      {icon === 'whatsapp' && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
        </svg>
      )}
    </a>
  );
}
