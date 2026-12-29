import { FaqItem } from '@/components/sections/FaqItem';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Wrap } from '@/components/ui/Wrap';

export function HomeFaq() {
  return (
    <section id='faq' className='pb-24 lg:pb-28'>
      <Wrap className='grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16'>
        <div className='reveal lg:sticky lg:top-28'>
          <Eyebrow>Veelgestelde vragen</Eyebrow>
          <h2 className='mb-5 text-h2 text-[clamp(1.9rem,3.6vw,2.7rem)]! text-heading'>
            Goed om te weten
          </h2>
          <p className='mb-7 text-muted'>
            Staat je vraag er niet bij? Bel gerust, we denken graag even mee.
          </p>
          <Button href='tel:0165558002' variant='quiet' size='sm' className='px-7!'>
            0165 55 80 02
          </Button>
          <ArrowLink href='/vragen' className='mt-6 flex!'>
            Bekijk alle vragen
          </ArrowLink>
        </div>
        <div className='stagger space-y-3'>
          <FaqItem question='Wat kost het om mijn administratie uit te besteden?' open>
            Dat hangt af van je omvang en van wat je zelf wilt blijven doen. We spreken altijd een
            vaste prijs per maand af, zodat je vooraf weet waar je aan toe bent. Na een kennismaking
            van een half uur kunnen we je een concreet bedrag noemen.
          </FaqItem>
          <FaqItem question='Kan ik midden in het jaar overstappen?'>
            Ja. We vragen je dossier op bij je huidige kantoor en pakken het op vanaf het punt waar
            zij gebleven zijn. Je loopt geen aangiftetermijn mis.
          </FaqItem>
          <FaqItem question='Moet ik zelf software aanschaffen?'>
            Nee. Je hoeft geen abonnement af te sluiten of bij te houden. Je levert je stukken aan op
            de manier die voor jou het makkelijkst werkt.
          </FaqItem>
        </div>
      </Wrap>
    </section>
  );
}
