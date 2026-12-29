import Link from 'next/link';
import { LogoMark } from '@/components/ui/LogoMark';
import { Wave } from '@/components/ui/Wave';
import { Wrap } from '@/components/ui/Wrap';
import type { NavLink } from '@/lib/site';

const LINKS: NavLink[] = [
  { href: '/#diensten', label: 'Diensten' },
  { href: '/over-ons', label: 'Over ons' },
  { href: '/vragen', label: 'Vragen' },
  { href: '/contact', label: 'Contact' },
  {
    href: 'https://www.facebook.com/VanDenMaagdenbergAdviesEnAdministratie/',
    label: 'Facebook',
  },
];

export function SiteFooter() {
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
            © 2027 Van den Maagdenberg Administratie en Advies V.O.F., Roosendaal
          </p>
        </div>
        <nav aria-label='Voetmenu' className='flex flex-wrap gap-x-7 gap-y-2 text-[15px]'>
          {LINKS.map((link) => (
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
