import type { ReactNode } from 'react';
import { Swirl } from '@/components/ui/Swirl';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';

type PanelProps = {
  tone: 'dark' | 'soft';
  children: ReactNode;
};

/** Large rounded panel with the logo stroke in the corner. */
export function Panel({ tone, children }: PanelProps) {
  const dark = tone === 'dark';

  return (
    <section className='py-10 lg:py-12'>
      <Wrap>
        <div
          className={cn(
            'reveal-scale relative isolate overflow-hidden rounded-4xl p-8 sm:p-10 lg:rounded-[2.5rem] lg:p-14',
            dark ? 'bg-inverse text-inverse-fg' : 'bg-accent-soft',
          )}
        >
          <Swirl
            width={360}
            className={cn(
              'right-[-90px] bottom-[-80px] z-0 rotate-[15deg]',
              dark ? 'text-accent opacity-14' : 'text-inverse opacity-7',
            )}
          />
          <div className='relative z-2'>{children}</div>
        </div>
      </Wrap>
    </section>
  );
}
