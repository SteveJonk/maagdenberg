import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { Panel } from '@/components/sections/Panel';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { StepNumber } from '@/components/ui/StepNumber';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Startersbegeleiding',
  description:
    'Met onze startersbegeleiding voldoe je aan alle eisen en zet je op de juiste manier een administratie voor je bedrijf op.',
};

const STEPS = [
  {
    title: 'De juiste rechtsvorm',
    body: 'Het begint al bij de keuze voor de rechtsvorm van je bedrijf.',
  },
  {
    title: 'Kamer van Koophandel en Belastingdienst',
    body: 'Beide hebben regels en eisen waar je bedrijf aan moet voldoen. Wij zorgen dat je dat doet.',
  },
  {
    title: 'Je administratie',
    body: 'We zetten die samen vanaf het begin op de juiste manier op.',
  },
  {
    title: 'Regelingen van de Belastingdienst',
    body: 'We maken je ermee bekend, zodat je het meeste uit je bedrijf haalt.',
  },
];

const TERMS = [
  'Kwartaalaangifte',
  'Btw aftrekken',
  'Regeling voor kleine ondernemers',
  'Negatieve belasting',
];

export default function StartersbegeleidingPage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Startersbegeleiding'
        title='De beste start voor je bedrijf'
        lead='De bedrijfsnaam en het logo zijn bedacht, en misschien staat je website er al. Dat zijn de leukste dingen aan een nieuw bedrijf. Er zit ook een kant aan waar je misschien wat hulp bij kunt gebruiken.'
        actions={
          <Button href='#contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/starter-atelier.jpg',
          alt: 'Ondernemer belt achter een laptop in het eigen atelier',
        }}
      />
      <section className='py-16 lg:py-20'>
        <Wrap className='grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20'>
          <div className='reveal lg:sticky lg:top-32'>
            <h2 className='mb-5 text-h2 text-heading'>Van rechtsvorm tot eerste aangifte</h2>
            <p className='text-lead text-muted'>
              Als je een bedrijf start, komt er van alles op je af. We lopen het samen met je door.
            </p>
          </div>
          <ol className='stagger'>
            {STEPS.map((step, index) => (
              <li
                key={step.title}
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
      <Panel tone='dark'>
        <h2 className='mb-6 max-w-2xl text-h2'>Heb je hier al van gehoord?</h2>
        <ul className='stagger mb-7 flex flex-wrap gap-3'>
          {TERMS.map((term) => (
            <li
              key={term}
              className='rounded-full border-2 border-white/25 px-5 py-2.5 text-[1.05rem] font-semibold'
            >
              {term}
            </li>
          ))}
        </ul>
        <p className='max-w-2xl text-lead text-white/80'>
          Zo niet, dan is dat geen probleem. Wij leggen je uit wat het betekent en wat het voor jouw
          bedrijf doet.
        </p>
      </Panel>
      <ServiceLinks exclude='/startersbegeleiding' />
      <ContactSection
        title='Ben jij een starter?'
        body='Heb je interesse in onze startersbegeleiding? Vul het formulier in, dan nemen we contact met je op voor een persoonlijke kennismaking.'
        subject='Ik start een bedrijf'
      />
    </main>
  );
}
