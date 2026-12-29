import type { ReactNode } from 'react';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';

type SplitSectionProps = {
  title: string;
  /** The paragraphs under the title. */
  children: ReactNode;
  /** The right-hand column. */
  aside: ReactNode;
  /** Align the columns at the top instead of the middle. */
  alignTop?: boolean;
};

export function SplitSection({ title, children, aside, alignTop }: SplitSectionProps) {
  return (
    <section className='py-16 lg:py-20'>
      <Wrap
        className={cn(
          'grid gap-12 lg:grid-cols-2 lg:gap-20',
          alignTop ? 'items-start' : 'items-center',
        )}
      >
        <div className='reveal'>
          <h2 className='mb-6 text-h2 text-heading'>{title}</h2>
          <div className='space-y-[1.15em] text-lead text-muted'>{children}</div>
        </div>
        <div className='reveal [--d:.1s]'>{aside}</div>
      </Wrap>
    </section>
  );
}
