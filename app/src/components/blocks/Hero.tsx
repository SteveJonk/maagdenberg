import { Fragment } from 'react';
import { CtaButton } from '@/components/ui/CtaButton';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

export function Hero({
  eyebrow,
  title,
  titleHighlight,
  lead,
  primaryCta,
  secondaryCta,
  note,
  image,
  badgeTitle,
  badgeText,
  context,
}: BlockProps<'hero'>) {
  const Heading = context.isMain ? 'h1' : 'h2';
  const photo = toImage(image, 1200, 1080);

  return (
    <section
      id='top'
      className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-14 pb-32 lg:pt-20 lg:pb-44'
    >
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-40 -right-32 size-[520px] rounded-full bg-accent/20 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-52 -left-40 size-[480px] rounded-full bg-accent-strong/15 blur-3xl'
      />
      <Swirl
        width={520}
        drift={0.07}
        className='top-[60px] right-[-90px] hidden text-accent opacity-30 lg:block'
      />
      <Swirl
        width={340}
        className='bottom-[-40px] left-[-150px] rotate-[200deg] text-inverse opacity-7'
      />

      <Wrap
        className={cn(
          'relative grid items-center gap-14 lg:gap-16',
          photo && 'lg:grid-cols-[1.05fr_1fr]',
        )}
      >
        <div>
          {eyebrow ? (
            <p className='reveal mb-7 inline-flex items-center gap-2.5 rounded-full border border-brand/60 bg-surface px-4 py-2 text-[13px] font-semibold tracking-wide text-brand-deep uppercase'>
              <span className='size-2 shrink-0 rounded-full bg-brand' /> {eyebrow}
            </p>
          ) : null}
          <Heading className='reveal mb-6 text-display text-heading [--d:.08s]'>
            {(title ?? '').split('\n').map((line, index) => (
              <Fragment key={index}>
                {index ? <br /> : null}
                {line}
              </Fragment>
            ))}
            {titleHighlight ? (
              <>
                {' '}
                <span className='relative inline-block'>
                  <span className='relative z-10'>{titleHighlight}</span>
                  <span
                    aria-hidden='true'
                    className='absolute right-1.5 bottom-1.5 left-0 z-0 h-3.5 rounded bg-brand/55'
                  />
                </span>
              </>
            ) : null}
          </Heading>
          <p className='reveal mb-9 max-w-[33rem] text-[1.18rem] text-muted [--d:.16s]'>{lead}</p>
          <div className='reveal flex flex-wrap items-center gap-3.5 [--d:.24s]'>
            <CtaButton cta={primaryCta} arrow />
            <CtaButton cta={secondaryCta} variant='outline' />
          </div>
          {note ? (
            <p className='reveal mt-7 flex items-center gap-2.5 text-[15px] text-muted [--d:.3s]'>
              <Icon name='check' strokeWidth={2.6} className='shrink-0 text-accent-strong' />
              {note}
            </p>
          ) : null}
        </div>

        {photo ? (
          <div className='reveal relative [--d:.15s]'>
            <Photo {...photo} preload className='aspect-[4/3.6] rounded-br-[7rem] shadow-photo' />
            {badgeTitle ? (
              <div className='absolute -bottom-7 -left-4 flex animate-float items-center gap-4 rounded-3xl bg-surface px-6 py-5 shadow-float sm:-left-8'>
                <span className='grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-strong'>
                  <Icon name='team' size={24} strokeWidth={2.2} />
                </span>
                <span className='leading-tight'>
                  <strong className='block text-[19px] font-bold text-heading'>{badgeTitle}</strong>
                  <span className='text-[14px] text-muted'>{badgeText}</span>
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </Wrap>
    </section>
  );
}
