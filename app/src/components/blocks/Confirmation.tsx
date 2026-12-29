import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import type { BlockProps } from '@/sanity/types';

export function Confirmation({ title, body, cta, context }: BlockProps<'confirmation'>) {
  const Heading = context.index === 0 ? 'h1' : 'h2';

  return (
    <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-16 pb-14 lg:pt-24 lg:pb-16'>
      <Swirl
        width={460}
        className='top-[30px] right-[-60px] z-0 hidden text-accent opacity-30 lg:block'
      />
      <Wrap className='relative'>
        <span className='reveal mb-7 grid size-16 place-items-center rounded-full bg-brand text-brand-fg'>
          <Icon name='check' size={32} strokeWidth={2.8} />
        </span>
        <Heading className='reveal mb-6 text-display text-[clamp(2.4rem,6vw,4rem)]! text-heading'>
          {title}
        </Heading>
        <p className='reveal mb-9 max-w-[36rem] text-[1.18rem] text-muted [--d:.08s]'>{body}</p>
        <div className='reveal [--d:.14s]'>
          <CtaButton cta={cta} variant='outline' />
        </div>
      </Wrap>
    </section>
  );
}
