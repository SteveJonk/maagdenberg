import { ArrowLink } from '@/components/ui/ArrowLink';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';
import { SERVICES } from '@/lib/services';

/** Same order as `SERVICES`. */
const TEASERS = [
  'Wij houden je administratie bij en up-to-date, zodat jij je uren in je bedrijf steekt in plaats van in je ordners.',
  'We kijken verder dan de aangifte. Welke mogelijkheden biedt de wet jou, en welke laat je nu liggen?',
  'Overnames, waarderingen en financieringsaanvragen. We hebben het vaker gedaan en weten waar banken op letten.',
  'Net begonnen? We zetten samen je administratie op en zorgen dat je vanaf dag één aan de eisen voldoet.',
  'Fiscaal advies dat specifiek op vastgoed is toegesneden, van de eerste aankoop tot een groeiende portefeuille.',
  'Overzicht kwijt, of twijfel je of alles goed geregeld is? We brengen het in kaart en vertellen je eerlijk waar je staat.',
];

export function ServicesGrid() {
  return (
    <section id='diensten' className='pt-28 pb-24 lg:pt-32 lg:pb-28'>
      <Wrap>
        <div className='reveal mb-14 max-w-2xl'>
          <Eyebrow>Wat we doen</Eyebrow>
          <h2 className='mb-5 text-h2-lg text-heading'>
            Van de boekhouding tot de grote beslissingen
          </h2>
          <p className='text-[1.1rem] text-muted'>
            Je kunt bij ons terecht voor de maandelijkse routine, maar net zo goed voor het moment
            dat er echt iets op het spel staat.
          </p>
        </div>

        <div className='stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {SERVICES.map((service, index) => (
            <article
              key={service.href}
              className='group rounded-[1.75rem] bg-surface-alt p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card'
            >
              <span className='mb-6 grid size-14 place-items-center rounded-2xl bg-inverse text-accent transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6'>
                <Icon name={service.icon} size={26} />
              </span>
              <h3 className='mb-2.5 text-[1.32rem] font-bold text-heading'>{service.label}</h3>
              <p className='mb-5 text-muted'>{TEASERS[index]}</p>
              <ArrowLink
                href={service.href}
                aria-label={`Lees meer over ${service.label.toLowerCase()}`}
              >
                Lees meer
              </ArrowLink>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
