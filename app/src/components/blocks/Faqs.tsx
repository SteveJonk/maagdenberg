import { ArrowLink } from '@/components/ui/ArrowLink';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { FaqItem } from '@/components/ui/FaqItem';
import { Wrap } from '@/components/ui/Wrap';
import { toLabeledHref } from '@/lib/links';
import { telHref } from '@/lib/site';
import type { BlockProps } from '@/sanity/types';

export function Faqs({ eyebrow, title, intro, link, faqs, context: { site } }: BlockProps<'faqs'>) {
  const more = toLabeledHref(link);

  return (
    <section id='faq' className='pb-24 lg:pb-28'>
      <Wrap className='grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16'>
        <div className='reveal lg:sticky lg:top-28'>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className='mb-5 text-h2 text-[clamp(1.9rem,3.6vw,2.7rem)]! text-heading'>{title}</h2>
          <p className='mb-7 text-muted'>{intro}</p>
          <Button href={telHref(site.phone)} variant='quiet' size='sm' className='px-7!'>
            {site.phone}
          </Button>
          {more ? (
            <ArrowLink href={more.href} className='mt-6 flex!'>
              {more.label}
            </ArrowLink>
          ) : null}
        </div>
        <div className='stagger space-y-3'>
          {faqs.map((faq, index) => (
            <FaqItem key={faq._id} faq={faq} open={index === 0} />
          ))}
        </div>
      </Wrap>
    </section>
  );
}
