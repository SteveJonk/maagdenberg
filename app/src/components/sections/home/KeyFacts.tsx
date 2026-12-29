import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';

const FACTS = [
  { value: 'Roosendaal', label: 'Gewoon bij je om de hoek' },
  { value: '7 mensen', label: 'Je kent ze bij naam' },
  { value: 'Binnen 1 dag', label: 'Reactie op je vraag' },
  { value: 'Vaste prijs', label: 'Vooraf duidelijk, geen verrassingen' },
];

export function KeyFacts() {
  return (
    <section aria-label='Kerngegevens' className='relative z-3 -mt-14 lg:-mt-20'>
      <Wrap>
        <div className='reveal-scale relative isolate grid grid-cols-2 overflow-hidden rounded-4xl bg-inverse text-inverse-fg shadow-panel lg:grid-cols-4 lg:rounded-[2.5rem]'>
          <Swirl
            width={280}
            className='-top-16 right-[-40px] z-0 hidden text-accent opacity-13 sm:block'
          />
          {FACTS.map((fact) => (
            <div
              key={fact.value}
              className='border-white/15 px-7 py-7 not-last:lg:border-r lg:px-8 lg:py-9'
            >
              <p className='mb-2 text-[1.45rem] leading-none font-extrabold lg:text-[1.6rem]'>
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
