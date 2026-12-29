/**
 * The slug of the page that renders at `/`.
 *
 * The home page is an ordinary `page` document like any other, so every place
 * that turns a slug into a path — links, the sitemap, the `/home` redirect —
 * has to map this one slug to the root. Use `pathForSlug` rather than
 * repeating the check.
 */
export const HOME_SLUG = 'home';

/** Turn a page slug into its path, mapping the home page onto `/`. */
export function pathForSlug(slug: string): string {
  return slug === HOME_SLUG ? '/' : `/${slug}`;
}

export type SanityLink = {
  linkType?: 'internal' | 'external' | null;
  href?: string | null;
  /** Id of a section to jump to; without a page, on the current page. */
  section?: string | null;
  internalLink?: { slug?: string | null } | null;
};

export type SanityLabeledLink = SanityLink & {
  label?: string | null;
};

/** Resolve a Sanity link/cta object to a usable href. */
export function resolveHref(link: SanityLink | undefined | null): string | undefined {
  if (!link) return undefined;
  if (link.linkType !== 'internal') return link.href?.trim() || undefined;

  const slug = link.internalLink?.slug;
  const path = slug ? pathForSlug(slug) : '';
  return `${path}${link.section ? `#${link.section}` : ''}` || undefined;
}

/** Internal hrefs are the ones the Next router can handle itself. */
export function isInternalHref(href: string): boolean {
  return href.startsWith('/');
}

/** Other websites open in a new tab; phone numbers and mail addresses do not. */
export function newTab(href: string) {
  return /^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {};
}

/** Anchor of a topic in the `faqTopics` block: `Btw en aangifte` -> `btw-en-aangifte`. */
export function topicId(title: string): string {
  return title
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** The levels between Home and a page: its parent, or Diensten for a service. */
export function breadcrumbTrail(page: {
  parent: { title: string; slug: string } | null;
  isService: boolean;
}): { href: string; label: string }[] {
  if (page.parent) return [{ href: pathForSlug(page.parent.slug), label: page.parent.title }];
  return page.isService ? [{ href: '/#diensten', label: 'Diensten' }] : [];
}

export function toLabeledHref(
  link: SanityLabeledLink | undefined | null,
): { label: string; href: string } | undefined {
  const href = resolveHref(link);
  if (!link?.label?.trim() || !href) return undefined;
  return { label: link.label, href };
}

/** The usable links of a menu; one without a label or a page is left out. */
export function toLabeledHrefs(links: SanityLabeledLink[] | undefined | null) {
  return (links ?? []).map(toLabeledHref).filter((link) => link !== undefined);
}
