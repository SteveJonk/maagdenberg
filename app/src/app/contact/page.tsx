import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { Panel } from '@/components/sections/Panel';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CheckList } from '@/components/ui/CheckList';
import { Photo } from '@/components/ui/Photo';
import { StepNumber } from '@/components/ui/StepNumber';
import { Swirl } from '@/components/ui/Swirl';
import { TextLink } from '@/components/ui/TextLink';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Neem contact op met Van den Maagdenberg Advies en Administratie in Roosendaal. Bel 0165 55 80 02 of laat je gegevens achter.',
};

const CHANNELS = [
  {
    href: 'tel:0165558002',
    title: '0165 55 80 02',
    body: 'Bel ons, ma t/m vr van 08.00 tot 16.30',
  },
  { href: 'mailto:info@nvdma.nl', title: 'info@nvdma.nl', body: 'Stuur een mail' },
  {
    href: 'https://www.google.com/maps/search/?api=1&query=Vijfhuizenberg+157+4708+AJ+Roosendaal',
    title: 'Route naar kantoor',
    body: 'Vijfhuizenberg 157, Roosendaal',
    external: true,
  },
  {
    href: 'https://www.facebook.com/VanDenMaagdenbergAdviesEnAdministratie/',
    title: 'Facebook',
    body: 'Lees wat mensen over ons zeggen',
    external: true,
  },
];

const STEPS = [
  {
    title: 'We bellen je',
    body: 'Binnen één werkdag nadat je je gegevens hebt achtergelaten. We prikken samen een moment.',
  },
  {
    title: 'Een half uur aan tafel',
    body: 'Bij ons op kantoor of digitaal. Je vertelt wat je doet en waar je tegenaan loopt.',
  },
  {
    title: 'Een voorstel op maat',
    body: 'Je krijgt zwart op wit wat we doen en wat het kost. Daarna beslis je rustig zelf.',
  },
];

export default function ContactPage() {
  return (
    <main id='main'>
      <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-10 pb-24 lg:pt-14 lg:pb-28'>
        <Swirl
          width={420}
          className='top-[10px] right-[-60px] z-0 hidden text-accent opacity-30 lg:block'
        />
        <Wrap className='relative'>
          <Breadcrumb current='Contact' />
          <h1 className='reveal mb-6 text-h1 text-heading'>Neem gerust contact op</h1>
          <p className='reveal max-w-[38rem] text-[1.15rem] text-muted [--d:.08s]'>
            Voor alles rondom <TextLink href='/administratie'>administratie</TextLink>,{' '}
            <TextLink href='/financiele-dienstverlening'>financiële dienstverlening</TextLink>,{' '}
            <TextLink href='/belastingadvies'>belastingadvies</TextLink>,{' '}
            <TextLink href='/startersbegeleiding'>startersbegeleiding</TextLink>,{' '}
            <TextLink href='/vastgoed-investeringen'>vastgoedinvesteringen</TextLink> of{' '}
            <TextLink href='/financiering'>financiering</TextLink>.
          </p>
        </Wrap>
      </section>
      <ContactSection
        className='relative -mt-10 pb-16 lg:pb-20'
        title='Vraag meer informatie aan'
        body='De eerste stap zetten naar meer overzicht in je financiën of onderneming? Laat je gegevens achter. Of nog beter: maak een afspraak, dan vertellen we je persoonlijk over de mogelijkheden en onze werkwijze.'
        subject='Administratie uitbesteden'
        extended
      />
      <section className='pb-24 lg:pb-28'>
        <Wrap>
          <h2 className='reveal mb-8 text-[1.6rem] font-extrabold tracking-[-.02em] text-heading'>
            Liever direct?
          </h2>
          <div className='stagger grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4'>
            {CHANNELS.map((channel) => (
              <a
                key={channel.href}
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener' } : {})}
                className='group block border-t-4 border-accent pt-5'
              >
                <span className='block text-[1.2rem] font-bold text-heading transition-colors group-hover:text-accent-strong'>
                  {channel.title}
                </span>
                <span className='text-muted'>{channel.body}</span>
              </a>
            ))}
          </div>
        </Wrap>
      </section>
      <section className='pb-20 lg:pb-28'>
        <Wrap className='grid items-center gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='reveal'>
            <Photo
              src='/images/kennismaken.jpg'
              alt='Twee mensen in gesprek aan tafel met koffie en een laptop'
              className='aspect-[4/3] rounded-tl-[7rem] shadow-photo'
            />
          </div>
          <div>
            <h2 className='reveal mb-8 text-h2 text-heading'>Zo gaat een kennismaking</h2>
            <ol className='stagger space-y-7'>
              {STEPS.map((step, index) => (
                <li key={step.title} className='flex gap-5'>
                  <StepNumber>{index + 1}</StepNumber>
                  <div>
                    <h3 className='mb-1 text-[1.2rem] font-bold text-heading'>{step.title}</h3>
                    <p className='text-muted'>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>
      <Panel tone='soft'>
        <div className='grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16'>
          <div>
            <h2 className='mb-4 text-h2 text-heading'>Handig om bij de hand te hebben</h2>
            <p className='mb-6 text-lead text-muted'>
              Niets hiervan is verplicht. Het helpt ons wel om je snel een goed antwoord te geven.
            </p>
            <ArrowLink href='/vragen'>Bekijk de veelgestelde vragen</ArrowLink>
          </div>
          <CheckList
            items={[
              'Je laatste jaarrekening of belastingaangifte',
              'Je meest recente btw-aangifte',
              'Het aantal facturen en bonnen per maand, ongeveer',
              'De vraag waar je het liefst morgen vanaf bent',
            ]}
          />
        </div>
      </Panel>
      <div className='h-12 lg:h-16' />
    </main>
  );
}
