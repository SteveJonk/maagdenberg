import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DarkBand } from '@/components/sections/DarkBand';
import { FaqItem } from '@/components/sections/FaqItem';
import { FiscalCalendar } from '@/components/sections/FiscalCalendar';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Image from '@/components/ui/Image';
import { Swirl } from '@/components/ui/Swirl';
import { TextLink } from '@/components/ui/TextLink';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Veelgestelde vragen',
  description:
    'Antwoord op vragen over overstappen, kosten, btw, aangifte en starten. Met een fiscale kalender en boekhoudtaal in gewoon Nederlands.',
};

const TOPICS = [
  { id: 'overstappen', label: 'Kennismaken en overstappen' },
  { id: 'samenwerken', label: 'Kosten en samenwerken' },
  { id: 'btw', label: 'Administratie en btw' },
  { id: 'aangifte', label: 'Aangifte inkomstenbelasting' },
  { id: 'starten', label: 'Een bedrijf starten' },
];

const TERMS = [
  {
    term: 'Jaarrekening',
    meaning: 'Het rapport van je jaar: wat je verdiende, wat je bezit en wat je nog moet betalen.',
  },
  {
    term: 'Voorlopige aanslag',
    meaning: 'Een schatting van je belasting, die je alvast in delen betaalt of terugkrijgt.',
  },
  {
    term: 'Voorbelasting',
    meaning: 'De btw die jij aan anderen betaalt en meestal mag terugvragen.',
  },
  {
    term: 'Liquiditeit',
    meaning: 'Of er genoeg geld op de rekening staat om de rekeningen van deze maand te betalen.',
  },
  {
    term: 'Afschrijven',
    meaning:
      'De kosten van iets duurs, zoals een machine, verdelen over de jaren dat je het gebruikt.',
  },
  {
    term: 'Debiteuren en crediteuren',
    meaning: 'Debiteuren moeten jou nog betalen. Crediteuren betaal jij nog.',
  },
];

function Topic({ topic, children }: { topic: (typeof TOPICS)[number]; children: ReactNode }) {
  return (
    <div
      id={topic.id}
      className='grid scroll-mt-28 grid-cols-1 items-start gap-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-16'
    >
      <h2 className='reveal text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-extrabold tracking-[-.02em] text-heading lg:sticky lg:top-32'>
        {topic.label}
      </h2>
      <div className='stagger min-w-0 space-y-3'>{children}</div>
    </div>
  );
}

export default function VragenPage() {
  const [overstappen, samenwerken, btw, aangifte, starten] = TOPICS;

  return (
    <main id='main'>
      <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-10 pb-14 lg:pt-14 lg:pb-16'>
        <Swirl
          width={420}
          className='top-[10px] right-[-60px] z-0 hidden text-accent opacity-30 lg:block'
        />
        <Wrap className='relative'>
          <Breadcrumb current='Vragen' />
          <h1 className='reveal mb-6 text-h1 text-heading'>Goed om te weten</h1>
          <p className='reveal mb-8 max-w-[36rem] text-[1.15rem] text-muted [--d:.06s]'>
            De vragen die ondernemers het vaakst hebben over hun cijfers, met een antwoord waar je
            iets aan hebt.
          </p>
          <ul className='reveal flex flex-wrap gap-2.5 [--d:.12s]'>
            {TOPICS.map((topic) => (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className='inline-block rounded-full border-2 border-heading/15 bg-surface px-5 py-2.5 font-semibold text-heading transition-colors hover:border-heading'
                >
                  {topic.label}
                </a>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section className='pb-10 lg:pb-14'>
        <Wrap className='space-y-14 lg:space-y-20'>
          <Topic topic={overstappen}>
            <FaqItem question='Kan ik midden in het jaar overstappen?'>
              Ja. We vragen je dossier op bij je huidige kantoor en pakken het op vanaf het punt waar
              zij gebleven zijn. Je loopt geen aangiftetermijn mis.
            </FaqItem>
            <FaqItem question='Zit ik na een kennismaking ergens aan vast?'>
              Nee. Een kennismaking duurt een half uur en is vrijblijvend. Daarna krijg je een
              voorstel en beslis je zelf of je verder wilt.
            </FaqItem>
            <FaqItem question='Wat neem ik mee naar een kennismaking?'>
              Niets is verplicht. Handig zijn je laatste jaarrekening of aangifte, je meest recente
              btw-aangifte en een lijstje met vragen. Op de{' '}
              <TextLink href='/contact'>contactpagina</TextLink> zie je hoe zo’n gesprek verloopt.
            </FaqItem>
          </Topic>

          <Topic topic={samenwerken}>
            <FaqItem question='Wat kost het om mijn administratie uit te besteden?'>
              Dat hangt af van je omvang en van wat je zelf wilt blijven doen. We spreken altijd een
              vaste prijs per maand af, zodat je vooraf weet waar je aan toe bent. Na een
              kennismaking van een half uur kunnen we je een concreet bedrag noemen.
            </FaqItem>
            <FaqItem question='Moet ik zelf software aanschaffen?'>
              Nee. Je hoeft geen abonnement af te sluiten of bij te houden. Je levert je stukken aan
              op de manier die voor jou het makkelijkst werkt.
            </FaqItem>
            <FaqItem question='Krijg ik een vast aanspreekpunt?'>
              Ja. Je hebt een vaste contactpersoon die je dossier kent. Geen callcenter en geen
              wisselende gezichten.
            </FaqItem>
            <FaqItem question='Hoe snel krijg ik antwoord op een vraag?'>
              In de regel binnen één werkdag. We zijn bereikbaar van maandag tot en met vrijdag van
              08.00 tot 16.30, en &apos;s avonds op afspraak.
            </FaqItem>
          </Topic>

          <Topic topic={btw}>
            <FaqItem question='Hoe vaak moet ik btw-aangifte doen?'>
              De meeste ondernemers doen dat per kwartaal. Soms is het per maand of per jaar. Bij een
              kwartaalaangifte moeten je aangifte en je betaling uiterlijk op de laatste dag van de
              maand na het kwartaal binnen zijn.
            </FaqItem>
            <FaqItem question='Hoe lang moet ik mijn administratie bewaren?'>
              In de meeste gevallen zeven jaar. Voor gegevens over onroerende zaken geldt tien jaar.
              De termijn begint pas te lopen als een stuk niet meer actueel is, dus bij een contract
              nadat het is afgelopen.
            </FaqItem>
            <FaqItem question={<>Wat is de kleine&shy;ondernemers&shy;regeling?</>}>
              Blijft je omzet onder de € 20.000 per kalenderjaar, dan kun je je aanmelden voor de
              KOR. Je rekent dan geen btw aan je klanten en doet geen btw-aangifte. Je kunt de btw
              over je eigen inkopen dan ook niet aftrekken. Of dat gunstig is, hangt af van je kosten
              en je klanten.
            </FaqItem>
            <FaqItem question='Welke kosten mag ik op de zaak zetten?'>
              Kosten die je voor je bedrijf maakt, zijn in principe aftrekbaar. Voor sommige kosten
              gelden aparte regels, zoals voor eten en drinken of een auto die je ook privé gebruikt.
              Twijfel je? Bewaar de bon en leg het aan ons voor.
            </FaqItem>
          </Topic>

          <Topic topic={aangifte}>
            <FaqItem question='Wanneer moet ik aangifte doen?'>
              Vanaf 1 maart kun je aangifte doen over het jaar ervoor. Meestal moet die voor 1 mei
              binnen zijn. Kijk voor de zekerheid op je aangiftebrief. Lees ook{' '}
              <TextLink href='/aangifte-inkomstenbelasting'>
                wanneer uitbesteden verstandig is
              </TextLink>
              .
            </FaqItem>
            <FaqItem question='Ik red het niet voor 1 mei. Wat nu?'>
              Vraag dan voor 1 mei uitstel aan bij de Belastingdienst. Doe je te laat aangifte zonder
              uitstel, dan kun je belastingrente of een boete krijgen. Bel ons op tijd, dan kijken we
              met je mee.
            </FaqItem>
            <FaqItem question='Heb ik mijn DigiD nodig als jullie de aangifte doen?'>
              Nee, die heb je niet nodig als wij je aangifte verzorgen.
            </FaqItem>
            <FaqItem question='Werken jullie ook voor particulieren?'>
              Ja. Voor je aangifte inkomstenbelasting of bij financiële vragen kun je ook bij ons
              terecht, ook als je geen onderneming hebt.
            </FaqItem>
          </Topic>

          <Topic topic={starten}>
            <FaqItem question='Welke rechtsvorm past bij mij?'>
              Dat hangt af van je plannen, je risico’s en wat je verwacht te verdienen. Bij een
              eenmanszaak ben je bijvoorbeeld met je privévermogen aansprakelijk voor schulden van de
              zaak, bij een bv in principe niet. We zetten de verschillen graag met je op een rij.
            </FaqItem>
            <FaqItem question='Vanaf wanneer moet ik een administratie bijhouden?'>
              Begin op de dag dat je je eerste kosten maakt. Ook uitgaven van vóór je inschrijving bij
              de Kamer van Koophandel kunnen vaak meetellen, dus bewaar die bonnen. Bij{' '}
              <TextLink href='/startersbegeleiding'>startersbegeleiding</TextLink> zetten we het
              samen met je op.
            </FaqItem>
          </Topic>
        </Wrap>
      </section>

      <DarkBand>
        <div className='mb-10 max-w-2xl'>
          <h2 className='reveal mb-4 text-h2'>Fiscale kalender 2027</h2>
          <p className='reveal text-lead text-white/80'>
            Uiterste datums voor ondernemers met een kwartaalaangifte. Valt de datum in het weekend,
            zorg dan dat je betaling op vrijdag de deur uit is.
          </p>
        </div>
        <FiscalCalendar />
      </DarkBand>

      <section className='py-16 lg:py-20'>
        <Wrap>
          <h2 className='reveal mb-10 text-h2 text-heading'>
            Boekhoudtaal, maar dan in gewoon Nederlands
          </h2>
          <dl className='stagger grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3'>
            {TERMS.map(({ term, meaning }) => (
              <div key={term} className='border-t-4 border-accent pt-5'>
                <dt className='mb-1.5 text-[1.2rem] font-bold text-heading'>{term}</dt>
                <dd className='text-muted'>{meaning}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section className='pb-24 lg:pb-28'>
        <Wrap>
          <div className='reveal-scale grid overflow-hidden rounded-4xl bg-accent-soft lg:grid-cols-2 lg:rounded-[2.5rem]'>
            <div className='self-center p-8 sm:p-10 lg:p-14'>
              <h2 className='mb-4 text-h2 text-heading'>Staat je vraag er niet bij?</h2>
              <p className='mb-8 text-lead text-muted'>
                Bel gerust, we denken graag even mee. We zijn er van maandag tot en met vrijdag, van
                08.00 tot 16.30.
              </p>
              <div className='flex flex-wrap gap-3.5'>
                <Button href='/contact'>
                  Stel je vraag <Icon name='arrow' strokeWidth={2.4} />
                </Button>
                <Button href='tel:0165558002' variant='outline'>
                  0165 55 80 02
                </Button>
              </div>
            </div>
            <div className='relative min-h-[260px] bg-linear-135/srgb from-inverse to-accent-strong'>
              <Image
                src='/images/telefoon.jpg'
                alt='Vrouw aan de telefoon achter een bureau met een laptop'
                fill
                sizes='(min-width: 1180px) 566px, (min-width: 1024px) 50vw, 100vw'
                className='object-cover'
              />
            </div>
          </div>
        </Wrap>
      </section>
    </main>
  );
}
