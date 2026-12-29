import { DarkBand } from '@/components/sections/DarkBand';
import type { BlockProps } from '@/sanity/types';

export function Statement({ title, body }: BlockProps<'statement'>) {
  return (
    <DarkBand>
      <div className='max-w-4xl'>
        <h2 className='reveal mb-8 text-[clamp(1.7rem,3.8vw,2.9rem)] leading-[1.2] font-extrabold tracking-[-.02em] text-balance'>
          {title}
        </h2>
        <p className='reveal max-w-2xl text-[1.12rem] text-white/80 [--d:.1s]'>{body}</p>
      </div>
    </DarkBand>
  );
}
