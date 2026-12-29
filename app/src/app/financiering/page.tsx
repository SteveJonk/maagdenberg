import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { Panel } from '@/components/sections/Panel';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Financiering',
  description:
    'Van den Maagdenberg Advies en Administratie maakt complexe processen eenvoudiger en geeft je deskundig financieel advies bij een financiering.',
};

const TOPICS = [
  {
    title: 'Aankoop en verkoop',
    body: 'Begeleiding bij het hele traject als je een bedrijf koopt of verkoopt.',
  },
  {
    title: 'Bedrijfswaardering',
    body: 'Weten wat een onderneming waard is voordat je beslist.',
  },
  {
    title: 'Bedrijfsactiviteiten financieren',
    body: 'De juiste financiering voor wat je met je bedrijf wilt doen.',
  },
];

export default function FinancieringPage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Financiering'
        title='De juiste financiering vinden, samen met ons'
        lead='Wij maken complexe processen eenvoudiger en geven je deskundig financieel advies bij een financiering. We staan naast je, in elke fase van je ondernemerschap. Zo weet je zeker dat je de juiste beslissingen neemt.'
        actions={
          <Button href='#contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/financiering.jpg',
          alt: 'Drie mensen ondertekenen een contract aan tafel',
        }}
      />
      <section className='py-16 lg:py-20'>
        <Wrap>
          <h2 className='reveal mb-10 max-w-2xl text-h2 text-heading'>Hier helpen we je bij</h2>
          <div className='stagger grid gap-x-10 gap-y-8 md:grid-cols-3'>
            {TOPICS.map((topic) => (
              <div key={topic.title} className='border-t-4 border-accent pt-6'>
                <h3 className='mb-2.5 text-[1.3rem] font-bold text-heading'>{topic.title}</h3>
                <p className='text-muted'>{topic.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
      <Panel tone='soft'>
        <div className='grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
          <h2 className='text-h2 text-heading'>
            Jarenlange ervaring in overnames, waarderingen en financieringen
          </h2>
          <div className='space-y-[1.15em] text-lead text-muted'>
            <p>
              Financiële transacties hebben vaak haken en ogen en vragen om veel uitzoekwerk. Wij
              nemen dat volledig van je over en weten precies waar we op moeten letten. Zo beslis je
              altijd op basis van de juiste informatie.
            </p>
            <p className='font-semibold text-heading'>
              Daarbij kijken we niet alleen naar de zakelijke kant. We hebben ook aandacht voor de
              emotionele kant.
            </p>
          </div>
        </div>
      </Panel>
      <ServiceLinks exclude='/financiering' />
      <ContactSection
        title='Benieuwd wat er mogelijk is?'
        body='Laat je gegevens achter, dan nemen we contact met je op om je te informeren.'
        subject='Financiering of overname'
      />
    </main>
  );
}
