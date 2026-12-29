import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function StepNumber({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-2xl bg-brand text-[20px] font-extrabold text-brand-fg',
        className,
      )}
    >
      {children}
    </span>
  );
}
