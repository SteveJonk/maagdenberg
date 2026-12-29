import { Eyebrow } from '@/components/ui/Eyebrow';
import { buttonClass } from '@/components/ui/Button';
import { Wrap } from '@/components/ui/Wrap';

const REVIEWS = [
  {
    source: null,
    quote: 'Super team, ze denken met je mee en staan altijd voor je klaar.',
    author: 'Abbas Hoteit',
  },
  {
    source: 'Review op Google',
    quote:
      'Een fijn boekhoudkantoor. Goede communicatie en klant gericht. Denken graag mee en helpen je echt daar waar nodig. Goede adviezen.',
    author: 'Dennis Crusio',
  },
  {
    source: 'Review op Trustoo',
    quote: 'Goed luisterend, empathisch vermogen en bereidwillig.',
    author: 'Monk Peters',
  },
];

export function Reviews() {
  return (
    <section id='ervaringen' className='py-24 lg:py-28'>
      <Wrap>
        <div className='reveal mb-12 flex flex-wrap items-end justify-between gap-6'>
          <div className='max-w-xl'>
            <Eyebrow>Ervaringen</Eyebrow>
            <h2 className='text-h2-lg text-heading'>Wat onze klanten zeggen</h2>
          </div>
          <a
            href='https://share.google/NcifI8SkQAMrVdCga'
            target='_blank'
            rel='noopener'
            className={buttonClass('quiet', 'sm')}
          >
            Bekijk alle reviews
          </a>
        </div>

        <div className='stagger grid gap-5 md:grid-cols-3'>
          {REVIEWS.map((review) => (
            <figure
              key={review.author}
              className='flex flex-col rounded-[1.75rem] bg-accent-soft p-8 even:bg-surface-alt'
            >
              {review.source ? (
                <p className='mb-4 text-[15px] leading-[30px] font-semibold text-accent-strong'>
                  {review.source}
                </p>
              ) : (
                <div
                  role='img'
                  aria-label='Vijf sterren'
                  className='mb-4 text-[20px] tracking-[3px] text-accent-strong'
                >
                  ★★★★★
                </div>
              )}
              <blockquote className='mb-6 text-[1.18rem] leading-snug font-semibold text-heading'>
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
