import type { Metadata } from 'next';
/*
 * FONT — change this import to change the site's typeface. Keep the `variable`
 * name: `globals.css` picks it up as `--font-sans` and `--font-display`.
 */
import { Plus_Jakarta_Sans } from 'next/font/google';
import { JsonLd } from '@/components/JsonLd';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { TrackingScriptsBody, TrackingScriptsHead } from '@/components/TrackingScripts';
import { ScrollEffects } from '@/components/ui/ScrollEffects';
import { siteJsonLd } from '@/lib/json-ld';
import { pathForSlug, toLabeledHref, toLabeledHrefs } from '@/lib/links';
import { SITE_URL } from '@/lib/site';
import { safeFetch } from '@/sanity/client';
import { sanityCache } from '@/sanity/fetch';
import { FOOTER_QUERY, NAVIGATION_QUERY } from '@/sanity/queries';
import type { FOOTER_QUERY_RESULT, NAVIGATION_QUERY_RESULT } from '@/sanity/sanity.types';
import { getSiteInformation } from '@/sanity/site-information';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  variable: '--font-sans-src',
  subsets: ['latin'],
});

/**
 * Site-wide metadata defaults; pages override what they set themselves.
 * `metadataBase` is what turns a relative og:image path into an absolute URL,
 * so set NEXT_PUBLIC_SITE_URL in production or social previews will break —
 * the sitemap and robots routes read the same value.
 */
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInformation();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: site.name,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    openGraph: {
      type: 'website',
      siteName: site.name,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [site, navigation, footer] = await Promise.all([
    getSiteInformation(),
    safeFetch<NAVIGATION_QUERY_RESULT>(NAVIGATION_QUERY, {}, sanityCache),
    safeFetch<FOOTER_QUERY_RESULT>(FOOTER_QUERY, {}, sanityCache),
  ]);

  return (
    <html
      lang={site.language}
      data-scroll-behavior='smooth'
      className={`${sans.variable} h-full antialiased`}
    >
      <head>
        <TrackingScriptsHead />
      </head>
      <body className='min-h-full'>
        {/* Vendor-specified position: first element inside <body>. */}
        <TrackingScriptsBody />
        {/* The organisation and the site belong on every page. */}
        <JsonLd data={siteJsonLd(site)} />
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-surface focus:px-5 focus:py-3 focus:font-semibold focus:text-heading focus:shadow-lg'
        >
          Naar de inhoud
        </a>
        <SiteHeader
          name={site.name}
          phone={site.phone}
          email={site.email}
          menuLabel={site.interfaceText.menuLabel}
          services={(navigation?.services ?? [])
            .filter(({ title }) => title.trim())
            .map(({ title, icon, slug }) => ({
              href: pathForSlug(slug),
              label: title,
              icon,
            }))}
          links={toLabeledHrefs(navigation?.links)}
          cta={toLabeledHref(navigation?.cta)}
        />
        {children}
        <SiteFooter links={toLabeledHrefs(footer?.links)} copyright={footer?.copyright} />
        <ScrollEffects />
      </body>
    </html>
  );
}
