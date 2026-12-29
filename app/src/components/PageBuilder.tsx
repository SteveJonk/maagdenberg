import type { ComponentType } from 'react';
import { Audience } from '@/components/blocks/Audience';
import { Benefits } from '@/components/blocks/Benefits';
import { Confirmation } from '@/components/blocks/Confirmation';
import { ContactForm } from '@/components/blocks/ContactForm';
import { ContactOptions } from '@/components/blocks/ContactOptions';
import { CtaBand } from '@/components/blocks/CtaBand';
import { Faqs } from '@/components/blocks/Faqs';
import { FaqTopics } from '@/components/blocks/FaqTopics';
import { FiscalCalendar } from '@/components/blocks/FiscalCalendar';
import { Glossary } from '@/components/blocks/Glossary';
import { Hero } from '@/components/blocks/Hero';
import { Highlight } from '@/components/blocks/Highlight';
import { InfoPanel } from '@/components/blocks/InfoPanel';
import { KeyFacts } from '@/components/blocks/KeyFacts';
import { MediaText } from '@/components/blocks/MediaText';
import { PageHero } from '@/components/blocks/PageHero';
import { Reviews } from '@/components/blocks/Reviews';
import { ServiceLinks } from '@/components/blocks/ServiceLinks';
import { Services } from '@/components/blocks/Services';
import { Statement } from '@/components/blocks/Statement';
import { Steps } from '@/components/blocks/Steps';
import { Switching } from '@/components/blocks/Switching';
import { Team } from '@/components/blocks/Team';
import { TextWithList } from '@/components/blocks/TextWithList';
import { Topics } from '@/components/blocks/Topics';
import type { BlockContext, BlockProps, PageBlock } from '@/sanity/types';

/**
 * Every block type and its component.
 *
 * ADDING A BLOCK, in this order:
 *   1. `studio/schemaTypes/blocks/<name>Type.ts`: the fields
 *   2. `studio/schemaTypes/index.ts` + `pageBuilderType.ts`: register it
 *   3. `src/sanity/queries.ts`: its fragment, then `npm run typegen`
 *   4. a component in `src/components/blocks/` and a line here; TypeScript
 *      reports it as missing until you do
 */
const BLOCKS: { [T in PageBlock['_type']]: ComponentType<BlockProps<T>> } = {
  audience: Audience,
  benefits: Benefits,
  confirmation: Confirmation,
  contactForm: ContactForm,
  contactOptions: ContactOptions,
  ctaBand: CtaBand,
  faqs: Faqs,
  faqTopics: FaqTopics,
  fiscalCalendar: FiscalCalendar,
  glossary: Glossary,
  hero: Hero,
  highlight: Highlight,
  infoPanel: InfoPanel,
  keyFacts: KeyFacts,
  mediaText: MediaText,
  pageHero: PageHero,
  reviews: Reviews,
  serviceLinks: ServiceLinks,
  services: Services,
  statement: Statement,
  steps: Steps,
  switching: Switching,
  team: Team,
  textWithList: TextWithList,
  topics: Topics,
};

/** Draws a page's blocks in order. An unknown type warns in development and renders nothing. */
export function PageBuilder({ page, path, site }: Omit<BlockContext, 'index'>) {
  return page.content?.map((block, index) => {
    const Block = BLOCKS[block._type] as
      | ComponentType<PageBlock & { context: BlockContext }>
      | undefined;

    if (!Block) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`PageBuilder: no component for block type "${block._type}"`);
      }
      return null;
    }
    return <Block key={block._key} {...block} context={{ index, page, path, site }} />;
  });
}
