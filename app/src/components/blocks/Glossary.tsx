import { Wrap } from '@/components/ui/Wrap';
import type { BlockProps } from '@/sanity/types';

export function Glossary({ title, items }: BlockProps<'glossary'>) {
  return (
    <section className='py-16 lg:py-20'>
      <Wrap>
        <h2 className='reveal mb-10 text-h2 text-heading'>{title}</h2>
        <dl className='stagger grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3'>
          {items.map((item) => (
            <div key={item._key} className='border-t-4 border-accent pt-5'>
              <dt className='mb-1.5 text-[1.2rem] font-bold text-heading'>{item.term}</dt>
              <dd className='text-muted'>{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </section>
  );
}
