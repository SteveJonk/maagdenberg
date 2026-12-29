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
import { resolveSiteInformation, SITE_URL } from '@/lib/site';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  variable: '--font-sans-src',
  subsets: ['latin'],
});

// Static for now. To read it from the CMS: `await getSiteInformation()` from
// `@/sanity/site-information`, which has the same shape.
const site = resolveSiteInformation(null);

/**
 * Site-wide metadata defaults; pages override what they set themselves.
 * `metadataBase` is what turns a relative og:image path into an absolute URL,
 * so set NEXT_PUBLIC_SITE_URL in production or social previews will break —
 * the sitemap and robots routes read the same value.
 */
export const metadata: Metadata = {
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollEffects />
      </body>
    </html>
  );
}
