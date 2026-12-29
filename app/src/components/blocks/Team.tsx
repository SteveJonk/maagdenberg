import { DarkBand } from '@/components/sections/DarkBand';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Photo } from '@/components/ui/Photo';
import { cn } from '@/lib/cn';
import { toImage } from '@/sanity/image';
import type { BlockProps } from '@/sanity/types';

export function Team({ eyebrow, title, body, people, quote, image }: BlockProps<'team'>) {
  const photo = toImage(image, 1200, 1020);

  return (
    <DarkBand id='team' className='pt-32 pb-32'>
      <div className={cn('grid items-center gap-14 lg:gap-20', photo && 'lg:grid-cols-2')}>
        <div className='reveal order-2 max-w-3xl lg:order-1'>
          <Eyebrow accent>{eyebrow}</Eyebrow>
          <h2 className='mb-6 text-h2-lg'>{title}</h2>
          <p className='mb-6 text-[1.12rem] text-white/80'>{body}</p>
          <div className='mb-9 grid gap-4 sm:grid-cols-2'>
            {people.map((person) => (
              <div key={person._id} className='rounded-3xl border border-white/15 p-6'>
                <p className='mb-1 text-[1.2rem] font-bold'>{person.name}</p>
                <p className='mb-3 text-[14.5px] font-semibold text-accent'>{person.role}</p>
                <p className='text-[15px] text-white/75'>{person.body}</p>
              </div>
            ))}
          </div>
          {quote ? (
            <p className='border-l-2 border-accent pl-5 text-[1.05rem] text-white/80 italic'>
              {quote}
            </p>
          ) : null}
        </div>
        {photo ? (
          <div className='reveal order-1 [--d:.12s] lg:order-2'>
            <Photo {...photo} className='aspect-[4/3.4] rounded-tl-[7rem] shadow-photo-dark' />
          </div>
        ) : null}
      </div>
    </DarkBand>
  );
}
