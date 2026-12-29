import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { StepNumber } from '@/components/ui/StepNumber';
import { Wrap } from '@/components/ui/Wrap';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

/** The content picks the layout: a photo, a lead, or neither (cards). */
export function Steps({ eyebrow, title, lead, image, items }: BlockProps<'steps'>) {
  const photo = toImage(image, 1200, 900);
  const label = eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null;

  if (photo) {
    return (
      <section className='pb-20 lg:pb-28'>
        <Wrap className='grid items-center gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='reveal'>
            <Photo {...photo} className='aspect-[4/3] rounded-tl-[7rem] shadow-photo' />
          </div>
          <div>
            {label}
            <h2 className='reveal mb-8 text-h2 text-heading'>{title}</h2>
            {lead ? <p className='reveal mb-8 text-lead text-muted'>{lead}</p> : null}
            <ol className='stagger space-y-7'>
              {items.map((step, index) => (
                <li key={step._key} className='flex gap-5'>
                  <StepNumber>{index + 1}</StepNumber>
                  <div>
                    <h3 className='mb-1 text-[1.2rem] font-bold text-heading'>{step.title}</h3>
                    <p className='text-muted'>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>
    );
  }

  if (lead) {
    return (
      <section className='py-16 lg:py-20'>
        <Wrap className='grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20'>
          <div className='reveal lg:sticky lg:top-32'>
            {label}
            <h2 className='mb-5 text-h2 text-heading'>{title}</h2>
            <p className='text-lead text-muted'>{lead}</p>
          </div>
          <ol className='stagger'>
            {items.map((step, index) => (
              <li
                key={step._key}
                className='mb-9 flex gap-6 border-b-2 border-surface-alt pb-9 last:mb-0 last:border-0 last:pb-0'
              >
                <StepNumber>{index + 1}</StepNumber>
                <div>
                  <h3 className='mt-1.5 mb-2 text-[1.3rem] font-bold text-heading'>{step.title}</h3>
                  <p className='text-muted'>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>
    );
  }

  return (
    <section id='werkwijze' className='py-24 lg:py-28'>
      <Wrap>
        <div className='reveal mb-14 max-w-2xl'>
          {label}
          <h2 className='mb-5 text-h2-lg text-heading'>{title}</h2>
        </div>

        <div className='stagger grid gap-6 md:grid-cols-3'>
          {items.map((step, index) => (
            <div
              key={step._key}
              className='relative rounded-[1.75rem] border-2 border-surface-alt bg-surface p-8 transition-colors duration-300 hover:border-brand'
            >
              <StepNumber className='absolute -top-5 left-8 shadow-step'>{index + 1}</StepNumber>
              <h3 className='mt-4 mb-3 text-[1.3rem] font-bold text-heading'>{step.title}</h3>
              <p className='text-muted'>{step.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
