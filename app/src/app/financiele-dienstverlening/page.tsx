import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { Panel } from '@/components/sections/Panel';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { SplitSection, TopicList } from '@/components/sections/SplitSection';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Financiële dienstverlening',
  description:
    'Met onze financiële dienstverlening brengen we structuur aan in je hele financiële situatie.',
};

const LIFE_EVENTS = [
  'Trouwen',
  'De geboorte van een kind',
  'Verhuizen',
  'Echtscheiding',
  'Hypotheek (over)sluiten',
  'Arbeidsongeschiktheid',
  'Overlijden',
  'Beleggen',
  'Bedrijfsoverdracht',
  '(Eerder) stoppen met werken',
];

export default function FinancieleDienstverleningPage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Financiële dienstverlening'
        title='Weer overzicht in je financiën'
        lead='Ken je dat gevoel dat je het overzicht kwijt bent? Dat je van alles hebt geregeld, maar je afvraagt of het ook echt goed is geregeld? Wij brengen structuur aan in je hele financiële situatie.'
        actions={
          <Button href='#contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/adviesgesprek.jpg',
          alt: 'Twee vrouwen in gesprek aan een bureau op kantoor',
        }}
      />
      <SplitSection
        title='Wat is financiële planning?'
        aside={
          <TopicList
            title='Wetten die in beweging zijn'
            items={[
              'Pensioenwetgeving',
              'Belastingwetgeving',
              'Erfrecht',
              'Arbeidsongeschiktheidswetgeving',
              'Zorgstelsel',
            ]}
          />
        }
      >
        <p>
          Financiële planning is een verzamelnaam voor planning op financieel, fiscaal en juridisch
          gebied. Die heb je nodig in elke levensfase. We analyseren je situatie en kijken wat er
          verandert.
        </p>
        <p>Want wetgeving verandert voortdurend, en niet alleen die voor pensioenen.</p>
      </SplitSection>
      <Panel tone='dark'>
        <h2 className='mb-5 max-w-2xl text-h2'>Ook je eigen leven verandert</h2>
        <p className='mb-8 max-w-2xl text-lead text-white/80'>
          Al deze gebeurtenissen hebben financiële gevolgen. Ze werken door in je inkomen en je
          vermogen.
        </p>
        <ul className='stagger flex flex-wrap gap-3'>
          {LIFE_EVENTS.map((event) => (
            <li
              key={event}
              className='rounded-full border-2 border-white/25 px-5 py-2.5 font-semibold'
            >
              {event}
            </li>
          ))}
        </ul>
      </Panel>
      <section className='pt-12 lg:pt-16'>
        <Wrap className='grid items-center gap-10 lg:grid-cols-2 lg:gap-20'>
          <div className='reveal'>
            <h2 className='mb-5 text-h2 text-heading'>Wat een financieel plan je laat zien</h2>
            <p className='text-lead text-muted'>
              Financiële planning geeft inzicht in je financiële levensloop. In het plan zie je wat
              de gevolgen zijn voor:
            </p>
          </div>
          <CheckList
            className='space-y-4 font-semibold text-heading'
            items={['Je netto besteedbaar inkomen', 'De ontwikkeling van je vermogen']}
          />
        </Wrap>
      </section>
      <ServiceLinks exclude='/financiele-dienstverlening' />
      <ContactSection
        title='Behoefte aan begeleiding?'
        body='Wil je hulp bij je financiële zaken of planning? Vul het formulier in, dan nemen we zo snel mogelijk contact met je op voor een persoonlijke kennismaking.'
        subject='Iets anders'
      />
    </main>
  );
}
