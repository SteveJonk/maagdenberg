import { PortableText, type PortableTextBlock, type PortableTextComponents } from 'next-sanity';
import { TextLink } from '@/components/ui/TextLink';
import { resolveHref, type SanityLink } from '@/lib/links';

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const href = resolveHref(value as SanityLink | undefined);
      return href ? <TextLink href={href}>{children}</TextLink> : <>{children}</>;
    },
  },
};

/** The `richText` type: paragraphs with links. Style it from the element around it. */
export function RichText({ value }: { value: unknown }) {
  if (!Array.isArray(value)) return null;
  return <PortableText value={value as PortableTextBlock[]} components={components} />;
}
