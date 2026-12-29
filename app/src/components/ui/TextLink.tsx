import type { ReactNode } from 'react';
import Link from 'next/link';

/** Link inside running text. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className='font-semibold text-accent-strong underline underline-offset-4'
    >
      {children}
    </Link>
  );
}
