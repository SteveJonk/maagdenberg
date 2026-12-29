import { CheckList } from '@/components/ui/CheckList';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { Swirl } from '@/components/ui/Swirl';
import { Wave } from '@/components/ui/Wave';
import { Wrap } from '@/components/ui/Wrap';
import { cn } from '@/lib/cn';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

export function Benefits({ eyebrow, title, items, image }: BlockProps<'benefits'>) {
  const photo = toImage(image, 1200, 990);

  return (
    <section className='relative isolate bg-surface-alt pt-32 pb-32 lg:pt-40 lg:pb-40'>
      <Wave edge='top' shape='c' />
      <Wave edge='bottom' shape='a' />
      <Swirl
        width={380}
        drift={-0.05}
        className='top-[18%] left-[-120px] z-0 hidden text-accent opacity-22 lg:block'
      />
      <Wrap
        className={cn(
          'relative z-2 grid items-center gap-14 lg:gap-20',
          photo && 'lg:grid-cols-[1fr_1.05fr]',
        )}
      >
        {photo ? (
          <div className='reveal'>
            <Photo {...photo} className='aspect-[4/3.3] rounded-br-[7rem] shadow-photo-soft' />
          </div>
        ) : null}
        <div className='reveal max-w-3xl [--d:.1s]'>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className='mb-8 text-h2-lg text-heading'>{title}</h2>
          <CheckList
            className='space-y-5 text-muted'
            items={items.map((item) => (
              <span key={item._key}>
                <strong className='font-semibold text-heading'>{item.title}</strong> {item.body}
              </span>
            ))}
          />
        </div>
      </Wrap>
    </section>
  );
}
