import Link from 'next/link';
import type { NavLink } from '@/lib/site';

type BreadcrumbProps = {
  /** The levels between Home and this page. */
  trail?: NavLink[];
  current: string;
};

const HOME: NavLink = { href: '/', label: 'Home' };

export function Breadcrumb({ trail = [], current }: BreadcrumbProps) {
  return (
    <nav aria-label='Kruimelpad' className='reveal mb-5'>
      <ol className='flex flex-wrap items-center gap-x-2.5 text-[15px] text-muted'>
        {[HOME, ...trail].map((link) => (
          <li key={link.href} className='contents'>
            <Link
              href={link.href}
              className='inline-block py-1.5 underline-offset-4 hover:text-accent-strong hover:underline'
            >
              {link.label}
            </Link>
            <span aria-hidden='true'>/</span>
          </li>
        ))}
        <li aria-current='page' className='font-semibold text-heading'>
          {current}
        </li>
      </ol>
    </nav>
  );
}
