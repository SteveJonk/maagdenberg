import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { DarkBand } from '@/components/sections/DarkBand';
import { FacadeDrawing } from '@/components/sections/FacadeDrawing';
import { PageHero, SERVICES_TRAIL } from '@/components/sections/PageHero';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { SplitSection } from '@/components/sections/SplitSection';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';

export const metadata: Metadata = {
  title: 'Vastgoedinvesteringen',
  description:
    'Van den Maagdenberg Advies en Administratie is al jaren een betrouwbare partner bij al je vastgoedinvesteringen.',
};

export default function VastgoedInvesteringenPage() {
  return (
    <main id='main'>
      <PageHero
        trail={SERVICES_TRAIL}
        current='Vastgoedinvesteringen'
        title={<>Je partner voor vastgoed&shy;investeringen</>}
        lead='Als investeerder in vastgoed moet je kunnen rekenen op fiscaal advies dat bij de sector past. Ons team is al jaren een betrouwbare partner bij vastgoedinvesteringen en alles wat daarbij komt kijken.'
        actions={
          <Button href='#contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        visual={<FacadeDrawing />}
      />
      <DarkBand>
        <div className='max-w-4xl'>
          <h2 className='reveal mb-8 text-[clamp(1.7rem,3.8vw,2.9rem)] leading-[1.2] font-extrabold tracking-[-.02em] text-balance'>
            Hoe structureer en financier je je investeringen en overnames, terwijl de wetgeving in
            binnen- en buitenland steeds verandert?
          </h2>
          <p className='reveal max-w-2xl text-[1.12rem] text-white/80 [--d:.1s]'>
            Een goed onderbouwde, strategische beslissing over je vastgoedportefeuille vraagt om
            inzicht in dit soort vragen. Onze gespecialiseerde fiscale vastgoedadviseurs hebben de
            antwoorden paraat, zodat jij je kunt richten op je core business.
          </p>
        </div>
      </DarkBand>
      <SplitSection
        title='Eén team, van begin tot eind'
        aside={
          <Photo
            src='/images/gevels.jpg'
            alt='Rij Nederlandse gevels met fietsen ervoor'
            className='aspect-[4/3] rounded-tl-[7rem] shadow-photo'
          />
        }
      >
        <p>
          Met geïntegreerd advies, toegespitst op jouw situatie, werkt ons toegewijde team toe naar
          een succesvolle afloop van ieder vastgoedproject.
        </p>
      </SplitSection>
      <ServiceLinks exclude='/vastgoed-investeringen' />
      <ContactSection
        title='Van plan om in vastgoed te investeren?'
        body='Heb je behoefte aan advies? Vul het formulier in, dan nemen we zo snel mogelijk contact met je op voor een persoonlijke kennismaking.'
        subject='Vastgoed'
      />
    </main>
  );
}
