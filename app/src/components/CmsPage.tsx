import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PageBuilder } from '@/components/PageBuilder';
import { pageFaqs, pageJsonLd } from '@/lib/json-ld';
import { breadcrumbTrail, HOME_SLUG, pathForSlug } from '@/lib/links';
import { client } from '@/sanity/client';
import { sanityCache } from '@/sanity/fetch';
import { pageImage, pageMetadata } from '@/sanity/metadata';
import { PAGE_QUERY } from '@/sanity/queries';
import { getSiteInformation } from '@/sanity/site-information';
import { tidyPage } from '@/sanity/tidy';

/** Not `safeFetch`: with the CMS down a page should fail, not look like a 404. */
async function getPage(slug: string) {
  const page = await client.fetch(PAGE_QUERY, { slug }, sanityCache);
  return page && tidyPage(page);
}

export async function cmsPageMetadata(slug: string): Promise<Metadata> {
  return pageMetadata(await getPage(slug), {
    isHome: slug === HOME_SLUG,
    path: pathForSlug(slug),
  });
}

/** One `page` document: its structured data and its blocks. */
export async function CmsPage({ slug }: { slug: string }) {
  const [page, site] = await Promise.all([getPage(slug), getSiteInformation()]);
  if (!page) notFound();

  const path = pathForSlug(slug);
  const isHome = slug === HOME_SLUG;

  return (
    <main id='main'>
      <JsonLd
        data={pageJsonLd({
          path,
          title: page.seo?.title || (isHome ? site.name : page.title),
          description: page.seo?.description,
          imageUrl: pageImage(page)?.url,
          dateModified: page._updatedAt,
          faqs: pageFaqs(page.content),
          language: site.language,
          // The same levels as the visible breadcrumb in the pageHero block.
          trail: isHome
            ? []
            : [
                ...breadcrumbTrail(page).map(({ href, label }) => ({ name: label, path: href })),
                { name: page.title, path },
              ],
        })}
      />
      <PageBuilder page={page} path={path} site={site} />
    </main>
  );
}
