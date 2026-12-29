import { SplitSection } from '@/components/sections/SplitSection';
import { CtaButton } from '@/components/ui/CtaButton';
import { Photo } from '@/components/ui/Photo';
import { RichText } from '@/components/ui/RichText';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

/** With a button the photo is tall; without one it is wide. */
export function MediaText({ title, body, closing, cta, image }: BlockProps<'mediaText'>) {
  if (!cta) {
    const wide = toImage(image, 1200, 900);
    return (
      <SplitSection
        title={title}
        aside={
          wide ? (
            <Photo {...wide} className='aspect-[4/3] rounded-tl-[7rem] shadow-photo' />
          ) : null
        }
      >
        <RichText value={body} />
        {closing ? <p className='text-[1.35rem] font-bold text-heading'>{closing}</p> : null}
      </SplitSection>
    );
  }

  const tall = toImage(image, 1200, 1500);
  return (
    <section className='py-16 lg:py-24'>
      <Wrap
        className={cn(
          'grid items-center gap-12 lg:gap-20',
          tall && 'lg:grid-cols-[1.25fr_.75fr]',
        )}
      >
        <div className='reveal max-w-3xl'>
          <h2 className='mb-6 text-h2 text-heading'>{title}</h2>
          <div className='space-y-[1.15em] text-[1.12rem] text-muted'>
            <RichText value={body} />
          </div>
          {closing ? (
            <p className='mt-7 text-[1.35rem] font-bold text-heading'>{closing}</p>
          ) : null}
          <div className='mt-9'>
            <CtaButton cta={cta} arrow />
          </div>
        </div>
        {tall ? (
          <div className='reveal [--d:.1s]'>
            <Photo {...tall} className='aspect-[4/5] rounded-br-[7rem] shadow-photo' />
          </div>
        ) : null}
      </Wrap>
    </section>
  );
}
