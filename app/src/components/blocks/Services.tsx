import { ArrowLink } from '@/components/ui/ArrowLink';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Wrap } from '@/components/ui/Wrap';
import { pathForSlug } from '@/lib/links';
import type { BlockProps } from '@/sanity/types';

export function Services({ eyebrow, title, lead, services }: BlockProps<'services'>) {
  return (
    <section id='diensten' className='pt-28 pb-24 lg:pt-32 lg:pb-28'>
      <Wrap>
        <div className='reveal mb-14 max-w-2xl'>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className='mb-5 text-h2-lg text-heading'>{title}</h2>
          <p className='text-[1.1rem] text-muted'>{lead}</p>
        </div>

        <div className='stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {services?.map((service) => (
            <article
              key={service._id}
              className='group rounded-[1.75rem] bg-surface-alt p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card'
            >
              <span className='mb-6 grid size-14 place-items-center rounded-2xl bg-inverse text-accent transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6'>
                <Icon name={service.icon} size={26} />
              </span>
              <h3 className='mb-2.5 text-[1.32rem] font-bold text-heading'>{service.title}</h3>
              <p className='mb-5 text-muted'>{service.teaser}</p>
              <ArrowLink
                href={pathForSlug(service.slug)}
                aria-label={`Lees meer over ${service.title.toLowerCase()}`}
              >
                Lees meer
              </ArrowLink>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
