import type { Metadata } from 'next';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';

export const metadata: Metadata = {
  title: 'Bedankt',
  description: 'Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.',
};

export default function BedanktPage() {
  return (
    <main id='main'>
      <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-16 pb-14 lg:pt-24 lg:pb-16'>
        <Swirl
          width={460}
          className='top-[30px] right-[-60px] z-0 hidden text-accent opacity-30 lg:block'
        />
        <Wrap className='relative'>
          <span className='reveal mb-7 grid size-16 place-items-center rounded-full bg-brand text-brand-fg'>
            <Icon name='check' size={32} strokeWidth={2.8} />
          </span>
          <h1 className='reveal mb-6 text-display text-[clamp(2.4rem,6vw,4rem)]! text-heading'>
            Bedankt!
          </h1>
          <p className='reveal mb-9 max-w-[36rem] text-[1.18rem] text-muted [--d:.08s]'>
            Gefeliciteerd met het zetten van je eerste stap. We nemen zo snel mogelijk contact met je
            op om kennis te maken. Bekijk intussen onze diensten.
          </p>
          <div className='reveal [--d:.14s]'>
            <Button href='/' variant='outline'>
              Terug naar home
            </Button>
          </div>
        </Wrap>
      </section>
      <ServiceLinks title='Onze diensten' />
    </main>
  );
}
