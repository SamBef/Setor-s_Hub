import { Navbar }        from '@/components/layout/Navbar';
import { Footer }        from '@/components/layout/Footer';
import { sanityClient }  from '@/sanity/lib/client';
import { SITE_SETTINGS } from '@/sanity/lib/queries';

interface SiteSettings {
  announcementBar:    string | null;
  announcementActive: boolean;
}

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const settings = await sanityClient.fetch(SITE_SETTINGS).catch((): SiteSettings | null => null);

  const showAnnouncement = (settings as SiteSettings | null)?.announcementActive
    && (settings as SiteSettings | null)?.announcementBar;

  return (
    <>
      <Navbar announcement={showAnnouncement ? (settings as SiteSettings).announcementBar : null} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
