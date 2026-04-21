import type { Metadata, Viewport } from 'next';
import { DM_Sans, DM_Serif_Display, Playfair_Display } from 'next/font/google';
import '@/styles/globals.css';

// ─── Fonts ────────────────────────────────────────────────────────────────────

const dmSans = DM_Sans({
  subsets:  ['latin'],
  variable: '--font-dm-sans',
  weight:   ['300', '400', '500', '700', '900'],
  display:  'swap',
});

const dmSerif = DM_Serif_Display({
  subsets:  ['latin'],
  variable: '--font-dm-serif',
  weight:   ['400'],
  display:  'swap',
});

const playfair = Playfair_Display({
  subsets:  ['latin'],
  variable: '--font-playfair',
  weight:   ['700', '800'],
  display:  'swap',
});

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default:  "Setor's Hub — Premium Processed Fish",
    template: "%s | Setor's Hub",
  },
  description:
    "Premium smoked, dried, and powdered fish from Ghana's coastal communities. Shipped worldwide.",
  metadataBase:  new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://setorshub.com'),
  openGraph: {
    type:        'website',
    siteName:    "Setor's Hub",
    title:       "Setor's Hub — Premium Processed Fish",
    description: "Smoked, dried, and powdered fish from Ghana's coast. Ships worldwide.",
  },
  twitter: { card: 'summary_large_image' },
  robots:  { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor:  '#F5F0E8',
  width:       'device-width',
  initialScale: 1,
};

// ─── Root layout ──────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
