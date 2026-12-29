import type { MouseEventHandler, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'line' | 'outline' | 'quiet';

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const baseClass =
  'inline-flex items-center gap-2.5 rounded-pill text-btn font-semibold transition-all';

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-brand-fg shadow-btn hover:-translate-y-0.5 hover:bg-brand-hover',
  line: 'border border-white/50 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/14',
  outline:
    'border-2 border-heading/15 bg-surface text-heading hover:-translate-y-0.5 hover:border-heading',
  /** Outline without the lift, for secondary spots. */
  quiet: 'border-2 border-heading/15 text-heading hover:border-heading',
};

const sizeClass = {
  md: 'px-8 py-4',
  sm: 'px-6 py-3.5',
} as const;

/** Class string for anything that should look like a button (e.g. a `<button>`). */
export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: keyof typeof sizeClass = 'md',
  className?: string,
) {
  return cn(baseClass, variantClass[variant], sizeClass[size], className);
}

export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
}: ButtonProps) {
  return onClick ? (
    <a
      href={href}
      className={buttonClass(variant, size, className)}
      onClick={onClick}
    >
      {children}
    </a>
  ) : (
    <Link
      href={href}
      className={buttonClass(variant, size, className)}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
