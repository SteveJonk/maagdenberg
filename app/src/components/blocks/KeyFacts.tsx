import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';
import type { BlockProps } from '@/sanity/types';

export function KeyFacts({ items, context: { index, page } }: BlockProps<'keyFacts'>) {
  // Only the opening of the homepage leaves room to slide over.
  const afterHero = page.content?.[index - 1]?._type === 'hero';

  return (
    <section
      aria-label='Kerngegevens'
      className={cn('relative z-3', afterHero ? '-mt-14 lg:-mt-20' : 'py-10 lg:py-12')}
    >
      <Wrap>
        <div
          className={cn(
            'reveal-scale relative isolate grid auto-cols-fr grid-cols-2 overflow-hidden rounded-4xl bg-inverse text-inverse-fg shadow-panel lg:rounded-[2.5rem]',
            // One row, until it would get too narrow.
            items.length > 4 ? 'lg:grid-cols-4' : 'lg:grid-flow-col lg:grid-cols-none',
          )}
        >
          <Swirl
            width={280}
            className='-top-16 right-[-40px] z-0 hidden text-accent opacity-13 sm:block'
          />
          {items.map((fact) => (
            <div
              key={fact._key}
              className='border-white/15 px-7 py-7 not-last:lg:border-r lg:px-8 lg:py-9'
            >
              <p className='mb-2 max-lg:-mr-7 text-[1.45rem] leading-none font-extrabold lg:text-[1.6rem]'>
                {fact.value}
              </p>
              <p className='text-[14.5px] text-white/70'>{fact.label}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
