import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import Link from 'next/link';

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
};

/** Standalone text link with an arrow that slides out on hover. */
export function ArrowLink({ href, children, className, ...rest }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-2 font-semibold text-accent-strong transition-all hover:gap-3',
        className,
      )}
      {...rest}
    >
      {children} <Icon name='arrow' size={17} strokeWidth={2.6} />
    </Link>
  );
}
