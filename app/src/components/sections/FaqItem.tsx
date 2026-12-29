import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

type FaqItemProps = {
  question: ReactNode;
  children: ReactNode;
  open?: boolean;
};

export function FaqItem({ question, children, open }: FaqItemProps) {
  return (
    <details
      open={open}
      className='group rounded-2xl border border-transparent bg-surface-alt transition-colors open:border-brand/45'
    >
      <summary className='flex min-h-[56px] cursor-pointer list-none items-start justify-between gap-5 px-7 py-5 text-[1.08rem] font-semibold text-heading'>
        <span>{question}</span>
        <span className='mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-surface transition-transform duration-300 group-open:rotate-45'>
          <Icon name='plus' size={16} strokeWidth={2.6} />
        </span>
      </summary>
      <p className='-mt-1 px-7 pb-6 text-muted'>{children}</p>
    </details>
  );
}
