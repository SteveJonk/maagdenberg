import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

type CheckListProps = {
  items: ReactNode[];
  /** Text colour and spacing. */
  className?: string;
};

export function CheckList({ items, className = 'space-y-4 text-muted' }: CheckListProps) {
  return (
    <ul className={cn('stagger', className)}>
      {items.map((item, index) => (
        <li key={index} className='flex gap-4'>
          <span className='mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-fg'>
            <Icon name='check' size={16} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
