import { CtaButton } from '@/components/ui/CtaButton';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import type { BlockProps } from '@/sanity/types';

export function Switching({ eyebrow, title, body, cta, items }: BlockProps<'switching'>) {
  return (
    <section id='overstappen' className='pb-24 lg:pb-28'>
      <Wrap>
        <div className='reveal-scale relative isolate overflow-hidden rounded-4xl bg-inverse p-10 text-inverse-fg lg:rounded-[2.5rem] lg:p-14'>
          <Swirl
            width={360}
            className='top-[-60px] left-[-80px] z-0 rotate-[15deg] text-accent opacity-14'
          />
          <div className='relative z-2 grid items-center gap-10 lg:grid-cols-[1fr_.95fr] lg:gap-16'>
            <div>
              <Eyebrow accent>{eyebrow}</Eyebrow>
              <h2 className='mb-5 text-h2 text-[clamp(1.9rem,3.6vw,2.7rem)]!'>{title}</h2>
              <p className='mb-8 max-w-lg text-lead text-white/80'>{body}</p>
              <CtaButton cta={cta} arrow className='shadow-none!' />
            </div>
            <ol className='stagger space-y-4'>
              {items.map((step, index) => (
                <li
                  key={step._key}
                  className='flex gap-4 rounded-2xl border border-white/15 px-6 py-5'
                >
                  <span className='grid size-8 shrink-0 place-items-center rounded-full bg-brand font-extrabold text-brand-fg'>
                    {index + 1}
                  </span>
                  <span>
                    <strong className='block font-semibold'>{step.title}</strong>
                    <span className='text-[15.5px] text-white/75'>{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
