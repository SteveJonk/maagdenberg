import type { ReactNode } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { IntakeForm, type IntakeSubject } from './IntakeForm';

type ContactSectionProps = {
  title: string;
  body: string;
  /** Preselected in the form. */
  subject?: IntakeSubject;
  extended?: boolean;
  className?: string;
};

function Detail({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className='flex items-start gap-4'>
      <span className='grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent'>
        <Icon name={icon} size={21} />
      </span>
      <span>
        <strong className='block font-semibold'>{title}</strong>
        {children}
      </span>
    </li>
  );
}

export function ContactSection({
  title,
  body,
  subject,
  extended,
  className = 'pb-24 lg:pb-28',
}: ContactSectionProps) {
  return (
    <section id='contact' className={className}>
      <Wrap>
        <div className='reveal-scale relative isolate grid overflow-hidden rounded-[2.5rem] bg-inverse lg:grid-cols-[1fr_.9fr]'>
          <Swirl
            width={320}
            className='bottom-[-70px] left-[-70px] z-0 rotate-[25deg] text-accent opacity-16'
          />
          <div className='relative z-2 p-10 text-inverse-fg lg:p-14'>
            <Eyebrow accent>Kennismaken</Eyebrow>
            <h2 className='mb-5 text-h2 text-[clamp(1.9rem,3.6vw,2.6rem)]!'>{title}</h2>
            <p className='mb-9 max-w-md text-lead text-white/80'>{body}</p>

            <ul className='space-y-5 text-[16px]'>
              <Detail icon='pin' title='Vijfhuizenberg 157'>
                <span className='text-white/70'>4708 AJ Roosendaal</span>
              </Detail>
              <Detail icon='phone' title='0165 55 80 02'>
                <a
                  href='mailto:info@nvdma.nl'
                  className='text-white/70 underline underline-offset-2 transition-colors hover:text-accent'
                >
                  info@nvdma.nl
                </a>
              </Detail>
              <Detail icon='clock' title='Ma t/m vr, 08.00 tot 16.30'>
                <span className='text-white/70'>&apos;s Avonds op afspraak</span>
              </Detail>
            </ul>
          </div>

          <div className='relative z-2 m-3 rounded-4xl bg-surface p-8 lg:my-3 lg:mr-3 lg:ml-0 lg:p-10'>
            <IntakeForm subject={subject} extended={extended} />
          </div>
        </div>
      </Wrap>
    </section>
  );
}
