import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { CmsPage, cmsPageMetadata } from '@/components/CmsPage';
import { HOME_SLUG } from '@/lib/links';
import { client } from '@/sanity/client';
import { sanityCache } from '@/sanity/fetch';
import { PAGE_SLUGS_QUERY } from '@/sanity/queries';

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Built ahead of time; a page published later is rendered on its first visit. */
export async function generateStaticParams() {
  const pages = await client.fetch(PAGE_SLUGS_QUERY, {}, sanityCache);
  return pages.filter(({ slug }) => slug !== HOME_SLUG).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return slug === HOME_SLUG ? {} : cmsPageMetadata(slug);
}

/** Every CMS page except the home page. Add a page in the studio and it is live. */
export default async function SlugPage({ params }: PageProps) {
  const { slug } = await params;
  // /home is the same document as /, so keep one canonical URL.
  if (slug === HOME_SLUG) permanentRedirect('/');
  return <CmsPage slug={slug} />;
}
