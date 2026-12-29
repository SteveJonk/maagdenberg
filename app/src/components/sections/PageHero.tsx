import type { ReactNode } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Photo } from '@/components/ui/Photo';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import type { NavLink } from '@/lib/site';

type PageHeroProps = {
  trail?: NavLink[];
  current: string;
  title: ReactNode;
  lead: string;
  /** The buttons under the lead. */
  actions: ReactNode;
  image?: { src: string; alt: string };
  /** Replaces the photo. */
  visual?: ReactNode;
};

export const SERVICES_TRAIL: NavLink[] = [{ href: '/#diensten', label: 'Diensten' }];

export function PageHero({ trail, current, title, lead, actions, image, visual }: PageHeroProps) {
  return (
    <section className='relative overflow-hidden bg-linear-to-b/srgb from-surface-alt to-surface pt-10 pb-20 lg:pt-14 lg:pb-24'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-40 -right-32 size-[520px] rounded-full bg-accent/20 blur-3xl'
      />
      <Swirl
        width={480}
        className='top-[40px] right-[-90px] z-0 hidden text-accent opacity-30 lg:block'
      />
      <Wrap className='relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16'>
        <div>
          <Breadcrumb trail={trail} current={current} />
          <h1 className='reveal mb-6 text-h1 text-balance text-heading [--d:.06s]'>{title}</h1>
          <p className='reveal mb-9 max-w-[35rem] text-[1.15rem] text-muted [--d:.12s]'>{lead}</p>
          <div className='reveal flex flex-wrap gap-3.5 [--d:.18s]'>{actions}</div>
        </div>
        <div className='reveal relative [--d:.12s]'>
          {image ? (
            <Photo {...image} preload className='aspect-[4/3] rounded-br-[7rem] shadow-photo' />
          ) : (
            visual
          )}
        </div>
      </Wrap>
    </section>
  );
}
