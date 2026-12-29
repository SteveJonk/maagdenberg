import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/sections/PageHero';
import { TeamSection } from '@/components/sections/TeamSection';
import { Button } from '@/components/ui/Button';
import { CheckList } from '@/components/ui/CheckList';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Over ons',
  description:
    'Van den Maagdenberg Advies en Administratie neemt je administratie uit handen. Wij denken overal in mee.',
};

export default function OverOnsPage() {
  return (
    <main id='main'>
      <PageHero
        current='Over ons'
        title='Wij denken mee, en denken verder'
        lead='Van den Maagdenberg Advies en Administratie is een middelgroot kantoor in Roosendaal. Met zijn zevenen runnen we ‘ons’ administratiekantoor. Dat zegt al hoe wij als medewerkers in het bedrijf staan.'
        actions={
          <Button href='/contact'>
            Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
          </Button>
        }
        image={{
          src: '/images/over-ons.jpg',
          alt: 'Twee vrouwen overleggen aan een grote houten tafel',
        }}
      />
      <section className='py-16 lg:py-20'>
        <Wrap className='grid items-start gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='reveal'>
            <h2 className='mb-6 text-h2 text-heading'>Direct en persoonlijk contact</h2>
            <div className='space-y-[1.15em] text-lead text-muted'>
              <p>
                Door onze inzet zijn we zeer betrokken bij onze cliënten. Bij ons gaan aanvragen niet
                in viervoud of over meerdere schijven. Je hebt direct, persoonlijk contact. Dat is
                een groot pluspunt van ons kantoor en onze cliënten ervaren het als heel positief.
              </p>
              <p>
                Je{' '}
                <Link
                  href='/administratie'
                  className='font-semibold text-accent-strong underline underline-offset-3'
                >
                  administratie
                </Link>{' '}
                uit handen geven is iets heel persoonlijks. Vertrouwen en een klik zijn daarom erg
                belangrijk. Een goede boekhouder verdient zijn geld terug, maar alleen als hij bereid
                is met je mee te denken.
              </p>
            </div>
          </div>
          <div className='rounded-4xl bg-surface-alt p-8 lg:p-10'>
            <h2 className='mb-6 text-[1.5rem] font-extrabold tracking-[-.02em] text-heading'>
              Even op een rij
            </h2>
            <CheckList
              items={[
                'Geen kostbare uren waarin je niet met je vak bezig bent',
                'Je administratie wordt professioneel en zeer accuraat verzorgd',
                'Je hebt altijd inzicht in je administratie en de stand van zaken',
                'Je hoeft geen dure software aan te schaffen',
                'Duidelijke overzichten',
                'Korte lijnen',
                'Direct, laagdrempelig en persoonlijk contact',
              ]}
            />
          </div>
        </Wrap>
      </section>
      <TeamSection
        image={{
          src: '/images/overleg.jpg',
          alt: 'Iemand legt iets uit tijdens een overleg met een laptop',
        }}
      />
      <section className='py-16 lg:py-24'>
        <Wrap className='grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-20'>
          <div className='reveal'>
            <h2 className='mb-6 text-h2 text-heading'>
              Op zondagavond nog even de administratie bijwerken?
            </h2>
            <div className='space-y-[1.15em] text-[1.12rem] text-muted'>
              <p>
                Als ondernemer wil je aan het werk zijn en doen waar je goed in bent. Met een
                eenmanszaak of als zzp’er is het veel en hard werken. Dan is de administratie op
                zondagavond een hele opgave.
              </p>
              <p>
                Wij kennen dat probleem niet. Wij doen de administratie namelijk gewoon overdag. Dat
                is ons vak, en we doen het met veel plezier.
              </p>
            </div>
            <p className='mt-7 mb-9 text-[1.35rem] font-bold text-heading'>
              Dus geen papierbergen meer op je bureau.
            </p>
            <Button href='/contact'>
              Plan een kennismaking <Icon name='arrow' strokeWidth={2.4} />
            </Button>
          </div>
          <div className='reveal [--d:.1s]'>
            <Photo
              src='/images/vakvrouw.jpg'
              alt='Vakvrouw aan het werk in een lichte werkplaats'
              className='aspect-[4/5] rounded-br-[7rem] shadow-photo'
            />
          </div>
        </Wrap>
      </section>
    </main>
  );
}
