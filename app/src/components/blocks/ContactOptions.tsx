import { Wrap } from '@/components/ui/Wrap';
import { mailtoHref, telHref, type SiteInformation } from '@/lib/site';
import { newTab } from '@/lib/links';
import type { BlockProps } from '@/sanity/types';

type Channel = BlockProps<'contactOptions'>['items'][number]['channel'];

/** Title and address of a channel, from the site information. */
function resolveChannel(channel: Channel, site: SiteInformation) {
  switch (channel) {
    case 'phone':
      return { href: telHref(site.phone), title: site.phone };
    case 'email':
      return { href: mailtoHref(site.email), title: site.email };
    case 'route': {
      const query = new URLSearchParams({ api: '1', query: site.address.join(' ') });
      return { href: `https://www.google.com/maps/search/?${query}`, title: 'Route naar kantoor' };
    }
    case 'facebook': {
      const href = site.socialLinks.find((url) => url.includes('facebook.com'));
      return href ? { href, title: 'Facebook' } : null;
    }
  }
}

export function ContactOptions({ title, items, context: { site } }: BlockProps<'contactOptions'>) {
  return (
    <section className='pb-24 lg:pb-28'>
      <Wrap>
        <h2 className='reveal mb-8 text-[1.6rem] font-extrabold tracking-[-.02em] text-heading'>
          {title}
        </h2>
        <div className='stagger grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4'>
          {items.map((item) => {
            const channel = resolveChannel(item.channel, site);
            return channel ? (
              <a
                key={item._key}
                href={channel.href}
                {...newTab(channel.href)}
                className='group block border-t-4 border-accent pt-5'
              >
                <span className='block text-[1.2rem] font-bold text-heading transition-colors group-hover:text-accent-strong'>
                  {channel.title}
                </span>
                <span className='text-muted'>{item.body}</span>
              </a>
            ) : null;
          })}
        </div>
      </Wrap>
    </section>
  );
}
