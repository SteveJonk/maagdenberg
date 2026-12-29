import type { Metadata } from 'next';
import { imageSrc, type SanityImage } from '@/sanity/image';
import { getSiteInformation } from '@/sanity/site-information';

export type SanitySeo = {
  title?: string | null;
  description?: string | null;
  ogImage?: unknown;
  noIndex?: boolean | null;
};

type SanityPage = {
  title?: string | null;
  seo?: SanitySeo | null;
  content?: readonly object[] | null;
} | null;

/** The image for social cards: the one an editor chose, or else the first photo on the page. */
export function pageImage(page: SanityPage): { url: string; alt?: string } | undefined {
  const images = [
    page?.seo?.ogImage,
    ...(page?.content ?? []).map((block) => ('image' in block ? block.image : null)),
  ] as (SanityImage | null | undefined)[];

  for (const image of images) {
    const url = imageSrc(image, 1200, 630);
    // JPEG: WhatsApp skips previews that are too heavy, and not every app reads WebP.
    if (url) return { url: `${url}&fm=jpg&q=80`, alt: image?.alt || undefined };
  }
}

/**
 * Map a page document's `seo` object onto Next metadata.
 *
 * IMPORTANT — Next merges metadata by KEY PRESENCE, not by value. Returning
 * `{ title: undefined }` deletes the root layout's title rather than
 * inheriting it, so every optional key below is added with a conditional
 * spread and is simply absent when the CMS field is empty. Keep that pattern
 * when you add fields here.
 */
type Options = {
  /**
   * On the home page the document title ("Home") is not a useful <title>, so
   * an unset `seo.title` falls through to the layout default instead.
   */
  isHome?: boolean;
  /** The page's own path: its canonical URL, whatever query string it was opened with. */
  path: string;
};

export async function pageMetadata(page: SanityPage, { isHome, path }: Options): Promise<Metadata> {
  const { interfaceText, name, language, addressCountry } = await getSiteInformation();
  if (!page) {
    return { title: interfaceText.notFoundMetaTitle, robots: { index: false } };
  }

  const seo = page.seo ?? {};
  const title = seo.title || (isHome ? null : page.title) || null;
  const description = seo.description || null;
  const image = pageImage(page);

  return {
    // The root layout's `title.template` appends the site name.
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: path },
    ...(seo.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: 'website',
      url: path,
      // `nl` with country NL, or `nl-NL` as is: both become `nl_NL`.
      locale: (language.includes('-') ? language : `${language}-${addressCountry}`).replace('-', '_'),
      // This object replaces the layout's, so the site name has to come along.
      siteName: name,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(image ? { images: [{ ...image, width: 1200, height: 630 }] } : {}),
    },
    ...(image ? { twitter: { card: 'summary_large_image' as const } } : {}),
  };
}
