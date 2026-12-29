import { FacadeDrawing } from '@/components/sections/FacadeDrawing';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CtaButton } from '@/components/ui/CtaButton';
import { Photo } from '@/components/ui/Photo';
import { RichText } from '@/components/ui/RichText';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';
import { breadcrumbTrail, topicId } from '@/lib/links';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

export function PageHero({
  title,
  lead,
  primaryCta,
  secondaryCta,
  visual,
  image,
  context: { index, isMain, page },
}: BlockProps<'pageHero'>) {
  const Heading = isMain ? 'h1' : 'h2';
  const breadcrumb = <Breadcrumb trail={breadcrumbTrail(page)} current={page.title} />;
  // The questions further down the page, as jump links.
  const topics = page.content?.flatMap((block) => (block._type === 'faqTopics' ? block.topics : []));
  const hasButtons = Boolean(primaryCta || secondaryCta);
  const jumpLinks = topics?.length ? (
    <ul className={cn('reveal flex flex-wrap gap-2.5 [--d:.12s]', hasButtons && 'mt-6')}>
      {topics.map((topic) => (
        <li key={topic._key}>
          <a
            href={`#${topicId(topic.title)}`}
            className='inline-block rounded-full border-2 border-heading/15 bg-surface px-5 py-2.5 font-semibold text-heading transition-colors hover:border-heading'
          >
            {topic.title}
          </a>
        </li>
      ))}
    </ul>
  ) : null;
  const buttons =
    hasButtons ? (
      <div className='reveal flex flex-wrap gap-3.5 [--d:.18s]'>
        <CtaButton cta={primaryCta} arrow />
        <CtaButton cta={secondaryCta} variant='outline' />
      </div>
    ) : null;

  if (visual === 'none') {
    // A contact form right after this slides up over the background.
    const beforeForm = page.content?.[index + 1]?._type === 'contactForm';

    return (
      <section
        className={cn(
          'relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-10 lg:pt-14',
          beforeForm ? 'pb-24 lg:pb-28' : 'pb-14 lg:pb-16',
        )}
      >
        <Swirl
          width={420}
          className='top-[10px] right-[-60px] z-0 hidden text-accent opacity-30 lg:block'
        />
        <Wrap className='relative'>
          {breadcrumb}
          <Heading className='reveal mb-6 text-h1 text-heading'>{title}</Heading>
          <div
            className={cn(
              'reveal space-y-[1em] text-[1.15rem] text-muted [--d:.06s]',
              jumpLinks ? 'max-w-[36rem]' : 'max-w-[38rem]',
              (jumpLinks || buttons) && 'mb-8',
            )}
          >
            <RichText value={lead} />
          </div>
          {buttons}
          {jumpLinks}
        </Wrap>
      </section>
    );
  }

  const photo = toImage(image, 1200, 900);
  const hasVisual = visual === 'drawing' || Boolean(photo);

  return (
    <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-10 pb-20 lg:pt-14 lg:pb-24'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-40 -right-32 size-[520px] rounded-full bg-accent/20 blur-3xl'
      />
      <Swirl
        width={480}
        className='top-[40px] right-[-90px] z-0 hidden text-accent opacity-30 lg:block'
      />
      <Wrap
        className={cn(
          'relative grid items-center gap-12 lg:gap-16',
          hasVisual && 'lg:grid-cols-[1.1fr_.9fr]',
        )}
      >
        <div>
          {breadcrumb}
          <Heading className='reveal mb-6 text-h1 text-balance text-heading [--d:.06s]'>
            {title}
          </Heading>
          <div className='reveal mb-9 max-w-[35rem] space-y-[1em] text-[1.15rem] text-muted [--d:.12s]'>
            <RichText value={lead} />
          </div>
          {buttons}
          {jumpLinks}
        </div>
        {hasVisual ? (
          <div className='reveal relative [--d:.12s]'>
            {photo && visual !== 'drawing' ? (
              <Photo {...photo} preload className='aspect-[4/3] rounded-br-[7rem] shadow-photo' />
            ) : (
              <FacadeDrawing />
            )}
          </div>
        ) : null}
      </Wrap>
    </section>
  );
}
