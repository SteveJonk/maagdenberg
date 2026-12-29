import type { ReactNode } from 'react';
import { Wrap } from '@/components/ui/Wrap';

type SplitSectionProps = {
  title: string;
  /** The paragraphs under the title. */
  children: ReactNode;
  /** The right-hand column. */
  aside: ReactNode;
};

export function SplitSection({ title, children, aside }: SplitSectionProps) {
  return (
    <section className='py-16 lg:py-20'>
      <Wrap className='grid items-center gap-12 lg:grid-cols-2 lg:gap-20'>
        <div className='reveal'>
          <h2 className='mb-6 text-h2 text-heading'>{title}</h2>
          <div className='space-y-[1.15em] text-lead text-muted'>{children}</div>
        </div>
        <div className='reveal [--d:.1s]'>{aside}</div>
      </Wrap>
    </section>
  );
}

/** Ruled list for the right-hand column. */
export function TopicList({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h3 className='mb-4 text-[1.2rem] font-bold text-heading'>{title}</h3>
      <ul className='divide-y-2 divide-surface-alt border-y-2 border-surface-alt'>
        {items.map((item) => (
          <li key={item} className='py-3.5 font-semibold text-heading'>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
