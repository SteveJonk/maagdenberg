import Link from 'next/link';
import { LogoMark } from '@/components/ui/LogoMark';
import { Wave } from '@/components/ui/Wave';
import { Wrap } from '@/components/ui/Wrap';
import { fillTokens } from '@/lib/form-fields';
import type { NavLink } from '@/lib/site';

type SiteFooterProps = {
  links: NavLink[];
  /** `{{year}}` becomes the current year. */
  copyright?: string | null;
};

export function SiteFooter({ links, copyright }: SiteFooterProps) {
  return (
    <footer className='relative isolate bg-inverse-deep pt-28 pb-12 text-white/70 lg:pt-36'>
      <Wave edge='top' shape='c' />
      <Wrap className='relative z-2 flex flex-wrap items-start justify-between gap-8'>
        <div>
          <div className='mb-4'>
            <span className='inline-block rounded-2xl bg-surface px-4 py-3'>
              <LogoMark className='h-10' />
            </span>
          </div>
          <p className='text-[14.5px]'>
            {fillTokens(copyright ?? '', { year: String(new Date().getFullYear()) })}
          </p>
        </div>
        <nav aria-label='Voetmenu' className='flex flex-wrap gap-x-7 gap-y-2 text-[15px]'>
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className='py-1.5 transition-colors hover:text-accent'
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Wrap>
    </footer>
  );
}
