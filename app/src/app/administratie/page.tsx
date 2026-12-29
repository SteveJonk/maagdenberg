import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { SplitSection } from '@/components/sections/SplitSection';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { TextLink } from '@/components/ui/TextLink';

export const metadata: Metadata = {
  title: 'Administratie',
  description:
    'Van den Maagdenberg Advies en Administratie ontzorgt je en geeft duidelijk inzicht in het financiële reilen en zeilen van je onderneming.',
};

function Benefit({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className='rounded-2xl bg-surface-alt px-6 py-5'>
      <strong className='mb-1 block text-[1.12rem] font-bold text-heading'>{title}</strong>
      <span className='text-muted'>{children}</span>
    </li>
  );
}

export default function AdministratiePage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Administratie'
        title='Geen omkijken meer naar je administratie'
        lead='Een goede administratie is de basis van een gezonde onderneming, dus ook van die van jou. Staat die basis, dan kun jij je richten op wat voor je bedrijf belangrijk is. En je vindt belangrijke informatie altijd terug.'
        actions={
          <Button href='#contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/administratie.jpg',
          alt: 'Bureau van boven gezien met laptop, rekenmachine en papieren',
        }}
      />
      <SplitSection
        title='Wij ontzorgen je volledig'
        aside={
          <ul className='stagger grid gap-4'>
            <Benefit title='Je financiële zaken'>Wij verwerken ze en houden alles actueel.</Benefit>
            <Benefit title='Salarisadministratie'>Die verzorgen we voor je.</Benefit>
            <Benefit title='Een goede start'>
              Net begonnen? We helpen je op weg met{' '}
              <TextLink href='/startersbegeleiding'>startersbegeleiding</TextLink>.
            </Benefit>
          </ul>
        }
      >
        <p>
          Het is verstandig om genoeg aandacht aan je administratie te besteden en die up-to-date te
          houden. Maar niet elke ondernemer heeft de kennis of de tijd om al dat werk zelf te doen.
        </p>
        <p>
          Van den Maagdenberg Advies en Administratie neemt het je uit handen en geeft je duidelijk
          inzicht in het financiële reilen en zeilen van je onderneming.
        </p>
      </SplitSection>
      <ServiceLinks exclude='/administratie' />
      <ContactSection
        title='Benieuwd hoe wij dit doen?'
        body='Laat je gegevens achter, dan nemen we contact met je op en vertellen we je wat de mogelijkheden zijn.'
        subject='Administratie uitbesteden'
      />
    </main>
  );
}
