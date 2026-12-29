'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { LogoMark } from '@/components/ui/LogoMark';
import { useMobileNav } from '@/hooks/useMobileNav';
import { useStickyTopbar } from '@/hooks/useStickyTopbar';
import { cn } from '@/lib/cn';
import { mailtoHref, telHref, type NavLink } from '@/lib/site';

export type HeaderService = NavLink & { icon: IconName };

type SiteHeaderProps = {
  name: string;
  phone: string;
  email: string;
  menuLabel: string;
  services: HeaderService[];
  links: NavLink[];
  cta?: NavLink;
};

function currentPage(pathname: string, href: string) {
  return pathname === href ? ('page' as const) : undefined;
}

function ServicesMenu({ pathname, services }: { pathname: string; services: HeaderService[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className='relative'
      onBlur={(event) => {
        // No relatedTarget means a click on something unfocusable; the click
        // listener above decides about those.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type='button'
        aria-expanded={open}
        aria-controls='dienstenMenu'
        onClick={() => setOpen((prev) => !prev)}
        className='inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 transition-colors hover:bg-surface-alt'
      >
        Diensten{' '}
        <Icon
          name='chevron'
          size={16}
          strokeWidth={2.6}
          className={cn('transition-transform duration-200 ease-[ease]', open && 'rotate-180')}
        />
      </button>
      <div
        id='dienstenMenu'
        className={cn(
          'absolute top-full left-1/2 -ml-[290px] w-[580px] pt-4 transition-all duration-[180ms] ease-[ease]',
          open ? 'visible opacity-100' : 'invisible -translate-y-1.5 opacity-0',
        )}
      >
        <ul className='grid grid-cols-2 gap-1.5 rounded-[1.75rem] bg-surface p-3 shadow-menu ring-1 ring-heading/5'>
          {services.map((service) => (
            <li key={service.href}>
              <Link
                href={service.href}
                aria-current={currentPage(pathname, service.href)}
                onClick={() => setOpen(false)}
                className='flex items-center gap-3.5 rounded-2xl px-3.5 py-3 font-semibold text-heading transition-colors hover:bg-surface-alt aria-[current=page]:bg-surface-alt aria-[current=page]:text-accent-strong'
              >
                <span className='grid size-10 shrink-0 place-items-center rounded-xl bg-inverse text-accent'>
                  <Icon name={service.icon} />
                </span>
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const desktopLinkClass =
  'rounded-full px-4 py-2.5 transition-colors hover:bg-surface-alt aria-[current=page]:bg-surface-alt aria-[current=page]:text-accent-strong';

const mobileLinkClass =
  'nav-item block border-b border-surface-alt py-4 text-[1.35rem] font-bold text-heading aria-[current=page]:text-accent-strong';

function MobileNav({
  phone,
  email,
  menuLabel,
  services,
  links,
  cta,
  pathname,
  open,
  onClose,
}: Omit<SiteHeaderProps, 'name'> & {
  pathname: string;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open) dialog?.showModal();
    else dialog?.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id='mobileNav'
      aria-label='Mobiel menu'
      onClose={onClose}
      onClick={(event) => {
        // The dialog itself is only hit on its backdrop or padding.
        const target = event.target as Element;
        if (event.clientX < event.currentTarget.getBoundingClientRect().left || target.closest('a')) {
          onClose();
        }
      }}
      className='nav-panel fixed top-0 right-0 left-auto h-dvh max-h-none w-[86%] max-w-[380px] overflow-y-auto overscroll-contain bg-surface px-7 pt-6 pb-8 text-fg shadow-drawer'
    >
      <nav aria-label='Mobiel menu' className='flex min-h-full flex-col'>
        <div className='mb-8 flex items-center justify-between'>
          <span className='text-[13px] font-semibold tracking-[.14em] text-accent-strong uppercase'>
            {menuLabel}
          </span>
          <button
            type='button'
            aria-label='Menu sluiten'
            onClick={onClose}
            className='grid size-12 place-items-center rounded-2xl bg-surface-alt text-heading'
          >
            <Icon name='close' strokeWidth={2.4} />
          </button>
        </div>
        {services.length ? (
          <details
            key={pathname}
            open={services.some((service) => service.href === pathname)}
            className='nav-item group border-b border-surface-alt'
          >
            <summary className='flex cursor-pointer list-none items-center justify-between py-4 text-[1.35rem] font-bold text-heading'>
              Diensten{' '}
              <Icon
                name='chevron'
                size={22}
                strokeWidth={2.6}
                className='transition-transform duration-200 ease-[ease] group-open:rotate-180'
              />
            </summary>
            <ul className='-mt-1 pb-4'>
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    aria-current={currentPage(pathname, service.href)}
                    className='block py-2.5 text-[1.08rem] font-medium text-muted aria-[current=page]:font-semibold aria-[current=page]:text-accent-strong'
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={currentPage(pathname, link.href)}
            className={mobileLinkClass}
          >
            {link.label}
          </Link>
        ))}
        {cta ? (
          <Link
            href={cta.href}
            aria-current={currentPage(pathname, cta.href)}
            className='nav-item mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-4 text-btn font-semibold text-brand-fg shadow-btn'
          >
            {cta.label}
          </Link>
        ) : null}
        <div className='nav-item mt-auto pt-8 text-[15px] text-muted'>
          <a href={telHref(phone)} className='block text-[1.05rem] font-semibold text-heading'>
            {phone}
          </a>
          <a href={mailtoHref(email)} className='block'>
            {email}
          </a>
        </div>
      </nav>
    </dialog>
  );
}

export function SiteHeader({ name, ...menu }: SiteHeaderProps) {
  const { services, links, cta } = menu;
  const pathname = usePathname();
  const stuck = useStickyTopbar();
  const { open, toggle, close } = useMobileNav();
  const isHome = pathname === '/';

  return (
    <>
      <header
        className={cn(
          // Menu items share one row: let them wrap between words, never inside one.
          'sticky top-0 z-50 wrap-break-word bg-surface/80 backdrop-blur-lg transition-shadow duration-300',
          stuck && 'shadow-topbar',
        )}
      >
        <div className='mx-auto flex max-w-site items-center justify-between gap-6 px-wrap py-4'>
          <Link
            href={isHome ? '#top' : '/'}
            aria-label={`${name}, naar ${isHome ? 'boven' : 'de homepage'}`}
            className='shrink-0'
          >
            <LogoMark className='h-14 lg:h-16' />
          </Link>

          <nav
            aria-label='Hoofdmenu'
            className='hidden items-center gap-1 text-nav font-medium lg:flex'
          >
            {services.length ? <ServicesMenu pathname={pathname} services={services} /> : null}
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={currentPage(pathname, link.href)}
                className={desktopLinkClass}
              >
                {link.label}
              </Link>
            ))}
            {cta ? (
              <Link
                href={cta.href}
                aria-current={currentPage(pathname, cta.href)}
                className='ml-3 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-brand-fg shadow-btn-sm transition-all hover:-translate-y-0.5 hover:bg-brand-hover'
              >
                {cta.label}
              </Link>
            ) : null}
          </nav>

          <button
            type='button'
            aria-label='Menu openen'
            aria-expanded={open}
            aria-controls='mobileNav'
            onClick={toggle}
            className='grid size-12 place-items-center rounded-2xl border-2 border-surface-alt text-heading lg:hidden'
          >
            <Icon name='menu' size={22} strokeWidth={2.2} />
          </button>
        </div>
      </header>
      <MobileNav {...menu} pathname={pathname} open={open} onClose={close} />
    </>
  );
}
