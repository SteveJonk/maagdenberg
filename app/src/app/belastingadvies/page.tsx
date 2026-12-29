import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { Panel } from '@/components/sections/Panel';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { SplitSection, TopicList } from '@/components/sections/SplitSection';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Belastingadvies',
  description:
    'Van den Maagdenberg Advies en Administratie is de plek voor belastingadvies. Wij zorgen ervoor dat je alle fiscale mogelijkheden benut.',
};

export default function BelastingadviesPage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Belastingadvies'
        title='Hoe besparen we je zoveel mogelijk belasting?'
        lead='Wij zijn je spin in het web binnen de fiscale wetgeving. We zorgen ervoor dat je alle mogelijkheden benut die de wet je biedt. Dat is namelijk je goed recht.'
        actions={
          <>
            <Button href='#contact'>
              Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
            </Button>
            <Button href='/aangifte-inkomstenbelasting' variant='outline'>
              Aangifte uitbesteden
            </Button>
          </>
        }
        image={{
          src: '/images/belastingadvies.jpg',
          alt: 'Iemand rekent iets na en schrijft het op in een notitieboek',
        }}
      />
      <SplitSection
        title='Samen zoeken we het antwoord'
        aside={
          <TopicList
            title='Alle kennis in huis voor onder andere'
            items={[
              'Fiscale subsidies',
              'Alle belastingaangiften',
              'Betalingsregeling aanvragen',
              'Pensioenberekeningen',
              'Belastingconstructies',
              'De voordeligste auto van de zaak',
            ]}
          />
        }
      >
        <p>
          Onze ondersteuning bij belastingen draait om één vraag: hoe kunnen we jou zoveel mogelijk
          belasting besparen?
        </p>
        <p>
          Ervaren adviseurs vertellen je hoe je binnen de wettelijke mogelijkheden de winst kunt
          drukken, welke constructie het voordeligst is en van welke fiscale maatregelen jij en je
          bedrijf gebruik kunnen maken.
        </p>
      </SplitSection>
      <Panel tone='dark'>
        <div className='grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
          <div>
            <h2 className='mb-5 text-h2'>Profiteer van belastingvoordelen</h2>
            <p className='text-lead text-white/80'>
              Alle belastingvoordelen voor ondernemers passen we toe, natuurlijk in overleg met jou.
              Het geeft rust om te weten dat je geen problemen krijgt en toch zo weinig mogelijk
              belasting betaalt.
            </p>
          </div>
          <CheckList
            className='space-y-4 text-white/85'
            items={[
              'Je maakt gebruik van alle belastingvoordelen voor ondernemers',
              'Je slaapt rustig, zonder problemen of boetes',
              'Wij verdienen onszelf terug door je belasting te besparen',
            ]}
          />
        </div>
      </Panel>
      <ServiceLinks exclude='/belastingadvies' />
      <ContactSection
        title='Benieuwd wat jij kunt besparen?'
        body='Laat je gegevens achter, dan nemen we contact met je op en vertellen we je van welke belastingvoordelen je kunt profiteren.'
        subject='Belastingadvies'
      />
    </main>
  );
}
