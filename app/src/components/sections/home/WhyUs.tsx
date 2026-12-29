import { CheckList } from '@/components/ui/CheckList';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { Swirl } from '@/components/ui/Swirl';
import { Wave } from '@/components/ui/Wave';
import { Wrap } from '@/components/ui/Wrap';

const REASONS = [
  {
    title: 'Geen kostbare uren kwijt.',
    body: 'Jouw tijd gaat naar je klanten, niet naar bonnetjes.',
  },
  {
    title: 'Altijd inzicht in de stand van zaken.',
    body: 'Duidelijke overzichten, geen cijferbrij.',
  },
  {
    title: 'Geen dure software nodig.',
    body: 'Je hoeft zelf geen abonnement aan te schaffen of bij te houden.',
  },
  {
    title: 'Korte lijnen en direct contact.',
    body: 'Geen callcenter, gewoon iemand die je kent en je dossier kent.',
  },
  {
    title: 'Overdag afgehandeld.',
    body: 'Wij werken je administratie gewoon onder werktijd weg.',
  },
].map((reason) => (
  <span key={reason.title}>
    <strong className='font-semibold text-heading'>{reason.title}</strong> {reason.body}
  </span>
));

export function WhyUs() {
  return (
    <section className='relative isolate bg-surface-alt pt-32 pb-32 lg:pt-40 lg:pb-40'>
      <Wave edge='top' shape='c' />
      <Wave edge='bottom' shape='a' />
      <Swirl
        width={380}
        drift={-0.05}
        className='top-[18%] left-[-120px] z-0 hidden text-accent opacity-22 lg:block'
      />
      <Wrap className='relative z-2 grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20'>
        <div className='reveal'>
          <Photo
            src='/images/ondernemer-winkel.jpg'
            alt='Winkelier helpt lachend een klant aan de toonbank'
            className='aspect-[4/3.3] rounded-br-[7rem] shadow-photo-soft'
          />
        </div>
        <div className='reveal [--d:.1s]'>
          <Eyebrow>Waarom ondernemers voor ons kiezen</Eyebrow>
          <h2 className='mb-8 text-h2-lg text-heading'>Meedenken, en een stap verder denken</h2>
          <CheckList items={REASONS} className='space-y-5 text-muted' />
        </div>
      </Wrap>
    </section>
  );
}
