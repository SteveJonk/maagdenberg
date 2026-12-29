import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';
import { SERVICES } from '@/lib/services';

type ServiceLinksProps = {
  title?: string;
  /** Path of the page this is on, which is left out. */
  exclude?: string;
};

export function ServiceLinks({ title = 'Onze andere diensten', exclude }: ServiceLinksProps) {
  return (
    <section className='py-16 lg:py-20'>
      <Wrap>
        <h2 className='reveal mb-7 text-[1.6rem] font-extrabold tracking-[-.02em] text-heading'>
          {title}
        </h2>
        <ul className='stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {SERVICES.filter((service) => service.href !== exclude).map((service) => (
            <li key={service.href}>
              <Link
                href={service.href}
                className='group flex items-center gap-4 rounded-2xl bg-surface-alt px-5 py-4 font-semibold text-heading transition-colors hover:bg-accent-soft'
              >
                <span className='grid size-11 shrink-0 place-items-center rounded-xl bg-inverse text-accent'>
                  <Icon name={service.icon} />
                </span>
                {service.label}
                <span className='ml-auto text-accent-strong transition-transform group-hover:translate-x-1'>
                  <Icon name='arrow' size={18} strokeWidth={2.4} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
