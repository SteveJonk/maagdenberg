import { CtaButton } from '@/components/ui/CtaButton';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Wrap } from '@/components/ui/Wrap';
import type { BlockProps } from '@/sanity/types';

export function Reviews({ eyebrow, title, link, reviews }: BlockProps<'reviews'>) {
  return (
    <section id='ervaringen' className='py-24 lg:py-28'>
      <Wrap>
        <div className='reveal mb-12 flex flex-wrap items-end justify-between gap-6'>
          <div className='max-w-xl'>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className='text-h2-lg text-heading'>{title}</h2>
          </div>
          <CtaButton cta={link} variant='quiet' size='sm' />
        </div>

        <div className='stagger grid gap-5 md:grid-cols-3'>
          {reviews.map((review) => (
            <figure
              key={review._id}
              className='flex flex-col rounded-[1.75rem] bg-accent-soft p-8 even:bg-surface-alt'
            >
              {review.source ? (
                <p className='mb-4 text-[15px] leading-[30px] font-semibold text-accent-strong'>
                  {review.source}
                </p>
              ) : review.stars ? (
                <div
                  role='img'
                  aria-label={`${review.stars} van de 5 sterren`}
                  className='mb-4 text-[20px] tracking-[3px] text-accent-strong'
                >
                  {'★'.repeat(review.stars)}
                </div>
              ) : null}
              <blockquote className='-mr-4 mb-6 text-[1.18rem] leading-snug font-semibold text-heading'>
                {review.quote}
              </blockquote>
              <figcaption className='mt-auto text-[15px] text-muted'>{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
