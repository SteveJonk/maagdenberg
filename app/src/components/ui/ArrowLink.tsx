import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import { IconArrow } from './IconArrow';
import Link from 'next/link';

export const arrowLinkClass = cn(
  'group inline-flex items-center gap-3 py-[5px] text-arrow font-semibold',
  'max-md:py-[7px]',
);

export const arrowLinkCircClass = {
  md: cn(
    'grid size-9 place-items-center rounded-full border border-current',
    'transition-[background,color,transform] duration-300 ease-brand',
    'group-hover:translate-x-1 group-hover:bg-inverse group-hover:text-inverse-fg',
    'max-md:size-[38px]',
  ),
  sm: cn(
    'grid size-[34px] place-items-center rounded-full border border-current',
    'transition-[background,color,transform] duration-300 ease-brand',
    'group-hover:translate-x-1 group-hover:bg-inverse group-hover:text-inverse-fg',
    'max-md:size-[38px]',
  ),
} as const;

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

type ArrowLinkLabelProps = {
  children: ReactNode;
  iconSize?: number;
  circ?: keyof typeof arrowLinkCircClass;
  className?: string;
};

/** Label with a circular arrow, as a `<span>` for nesting inside another link. */
export function ArrowLinkLabel({
  children,
  iconSize = 12,
  circ = 'sm',
  className,
}: ArrowLinkLabelProps) {
  return (
    <span className={cn(arrowLinkClass, className)}>
      {children}{' '}
      <span className={arrowLinkCircClass[circ]}>
        <IconArrow size={iconSize} />
      </span>
    </span>
  );
}
