import type { ReactNode } from 'react';
import { Wave } from '@/components/ui/Wave';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';

type DarkBandProps = {
  id?: string;
  /** Outer spacing. */
  className?: string;
  children: ReactNode;
};

/** Full-width navy section between two waves. */
export function DarkBand({ id, className = 'mt-10 pt-28 pb-28', children }: DarkBandProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative isolate overflow-hidden bg-inverse text-inverse-fg lg:pt-40 lg:pb-40',
        className,
      )}
    >
      <Wave edge='top' shape='a' />
      <Wave edge='bottom' shape='b' />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-40 -right-40 size-[560px] rounded-full bg-accent/15 blur-3xl'
      />
      <Wrap className='relative z-2'>{children}</Wrap>
    </section>
  );
}
