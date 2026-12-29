import { Button } from '@/components/ui/Button';
import { CtaButton } from '@/components/ui/CtaButton';
import Image from '@/components/ui/Image';
import { Wrap } from '@/components/ui/Wrap';
import { telHref } from '@/lib/site';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

export function CtaBand({ title, body, cta, image, context: { site } }: BlockProps<'ctaBand'>) {
  const photo = toImage(image, 1200);
  const { x = 0.5, y = 0.5 } = image?.hotspot ?? {};

  return (
    <section className='pb-24 lg:pb-28'>
      <Wrap>
        <div className='reveal-scale grid overflow-hidden rounded-4xl bg-accent-soft lg:grid-cols-2 lg:rounded-[2.5rem]'>
          <div className='self-center p-8 sm:p-10 lg:p-14'>
            <h2 className='mb-4 text-h2 text-heading'>{title}</h2>
            <p className='mb-8 text-lead text-muted'>{body}</p>
            <div className='flex flex-wrap gap-3.5'>
              <CtaButton cta={cta} arrow />
              <Button href={telHref(site.phone)} variant='outline'>
                {site.phone}
              </Button>
            </div>
          </div>
          <div className='relative min-h-[260px] bg-linear-135/srgb from-inverse to-accent-strong'>
            {photo ? (
              <Image
                {...photo}
                alt={photo.alt}
                fill
                sizes='(min-width: 1180px) 566px, (min-width: 1024px) 50vw, 100vw'
                className='object-cover'
                // The box has no fixed shape, so the browser crops around the hotspot.
                style={{ objectPosition: `${x * 100}% ${y * 100}%` }}
              />
            ) : null}
          </div>
        </div>
      </Wrap>
    </section>
  );
}
