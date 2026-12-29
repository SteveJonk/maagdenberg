import { Wrap } from '@/components/ui/Wrap';
import type { BlockProps } from '@/sanity/types';

/** With a lead: intro on the left, list on the right. Without: columns. */
export function Topics({ title, lead, items }: BlockProps<'topics'>) {
  if (!lead) {
    return (
      <section className='py-16 lg:py-20'>
        <Wrap>
          <h2 className='reveal mb-10 max-w-2xl text-h2 text-heading'>{title}</h2>
          <div className='stagger grid gap-x-10 gap-y-8 md:grid-cols-3'>
            {items.map((topic) => (
              <div key={topic._key} className='border-t-4 border-accent pt-6'>
                <h3 className='mb-2.5 text-[1.3rem] font-bold text-heading'>{topic.title}</h3>
                <p className='text-muted'>{topic.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
    );
  }

  return (
    <section className='pt-10 pb-20 lg:pb-28'>
      <Wrap className='grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20'>
        <div className='reveal lg:sticky lg:top-32'>
          <h2 className='mb-5 text-h2 text-heading'>{title}</h2>
          <p className='text-lead text-muted'>{lead}</p>
        </div>
        <div>
          {items.map((topic) => (
            <div
              key={topic._key}
              className='reveal border-b-2 border-surface-alt py-7 first:pt-0 last:border-0'
            >
              <h3 className='mb-2 text-[1.25rem] font-bold text-heading'>{topic.title}</h3>
              <p className='text-muted'>{topic.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
