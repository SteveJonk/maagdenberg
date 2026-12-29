import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/json-ld';
import { pathForSlug } from '@/lib/links';
import { client } from '@/sanity/client';
import { sanityCache } from '@/sanity/fetch';
import { PAGE_SLUGS_QUERY } from '@/sanity/queries';

/**
 * Every CMS page that may be indexed, listed from the CMS itself.
 *
 * There are no per-page route files, so there is nothing to keep in sync by
 * hand: publish a page in the studio and it appears here. `lastModified`
 * comes from the document's own `_updatedAt`, which is what tells crawlers a
 * page is worth re-fetching.
 *
 * Served at `/sitemap.xml`; `robots.ts` points at it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await client.fetch(PAGE_SLUGS_QUERY, {}, sanityCache);

  return pages.filter((page) => !page.noIndex).map((page) => ({
    url: absoluteUrl(pathForSlug(page.slug)),
    lastModified: new Date(page._updatedAt),
  }));
}
