import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero } from '@/components/sections/PageHero';
import { SplitSection } from '@/components/sections/SplitSection';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Aangifte inkomstenbelasting',
  description:
    'Vanaf 1 maart kun je weer aangifte inkomstenbelasting doen. Lees wanneer het verstandig is om dat uit te besteden.',
};

const SITUATIONS = [
  {
    title: 'Je bezit onroerend goed',
    body: 'Daaronder vallen een eigen huis, een kantoor- of winkelpand en gebouwen die je verhuurt.',
  },
  {
    title: 'Je hebt veel spaargeld of je belegt in aandelen',
    body: 'Hoe zit het dan precies met de inkomstenbelasting? Wij geven je de antwoorden.',
  },
  {
    title: 'Je mag gebruikmaken van aftrekposten',
    body: 'Bepaalde kosten, zoals zorgkosten, studiekosten en alimentatie, mag je aftrekken. Dat geldt ook voor sommige giften aan goede doelen en voor vrijwilligerswerk. Wij zoeken voor je uit welke kosten je mag aftrekken.',
  },
  {
    title: 'Je werkt in het buitenland',
    body: 'In elk land gelden weer andere regels voor de loonbelasting. Laat daarom professionals uitzoeken wat je aan inkomstenbelasting moet betalen.',
  },
  {
    title: 'Je bent ondernemer met een eenmanszaak of vof',
    body: 'Je weet natuurlijk dat zakelijke kosten van je inkomen worden afgetrokken. Maar welke kosten mag je op de zaak zetten?',
  },
];

export default function AangifteInkomstenbelastingPage() {
  return (
    <main id='main'>
      <PageHero
        trail={[{ href: '/belastingadvies', label: 'Belastingadvies' }]}
        current='Aangifte inkomstenbelasting'
        title='Aangifte inkomstenbelasting'
        lead='Vanaf 1 maart kun je weer belastingaangifte doen over het afgelopen jaar. Besteed je die uit, als bedrijf of als particulier? Dan zorgen wij dat je alle mogelijkheden binnen de fiscale wetgeving benut.'
        actions={
          <Button href='#contact'>
            Vraag informatie aan <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/aangifte.jpg',
          alt: 'Handen op een rekenmachine naast een toetsenbord',
        }}
      />
      <SplitSection
        title='Waarom je aangifte uitbesteden?'
        aside={
          <CheckList
            items={[
              'Je bespaart veel tijd en geld',
              'Professionals doen je aangifte, dus je weet zeker dat het goed gebeurt',
              'Je weet zeker dat je niet te veel belasting betaalt',
              'Je hebt géén DigiD nodig',
            ]}
          />
        }
      >
        <p>
          Alle mogelijkheden benutten is je goed recht. Onze ondersteuning houdt in dat we samen een
          antwoord vinden op de vraag: hoe kunnen we je zoveel mogelijk belasting besparen?
        </p>
      </SplitSection>
      <section className='pt-10 pb-20 lg:pb-28'>
        <Wrap className='grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20'>
          <div className='reveal lg:sticky lg:top-32'>
            <h2 className='mb-5 text-h2 text-heading'>Wanneer is uitbesteden verstandig?</h2>
            <p className='text-lead text-muted'>
              Kijk of je jezelf herkent in een van deze punten.
            </p>
          </div>
          <div>
            {SITUATIONS.map((situation) => (
              <div
                key={situation.title}
                className='reveal border-b-2 border-surface-alt py-7 first:pt-0 last:border-0'
              >
                <h3 className='mb-2 text-[1.25rem] font-bold text-heading'>{situation.title}</h3>
                <p className='text-muted'>{situation.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
      <ContactSection
        title='Vraag vrijblijvend informatie aan'
        body='Benieuwd van welke belastingvoordelen jij kunt profiteren? Laat je gegevens achter, dan nemen we contact met je op.'
        subject='Belastingadvies'
      />
    </main>
  );
}
