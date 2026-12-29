import { Panel } from '@/components/sections/Panel';
import { CheckList } from '@/components/ui/CheckList';
import { cn } from '@/lib/cn';
import type { BlockProps } from '@/sanity/types';

export function Highlight({ title, intro, checks, keywords, closing }: BlockProps<'highlight'>) {
  const hasList = Boolean(checks?.length);
  const hasMore = Boolean(keywords?.length || closing);

  return (
    <Panel tone='dark'>
      <div className={hasList ? 'grid items-center gap-10 lg:grid-cols-2 lg:gap-16' : 'max-w-2xl'}>
        <div>
          <h2 className={cn('text-h2 max-sm:-mr-6', intro ? 'mb-5' : hasMore && 'mb-6')}>{title}</h2>
          {intro ? <p className='text-lead text-white/80'>{intro}</p> : null}
        </div>
        {checks?.length ? (
          <CheckList className='space-y-4 text-white/85' items={checks} />
        ) : null}
      </div>
      {keywords?.length ? (
        <ul className={cn('stagger flex flex-wrap gap-3', (intro || hasList) && 'mt-8')}>
          {keywords.map((keyword, index) => (
            <li
              key={index}
              className='rounded-full border-2 border-white/25 px-5 py-2.5 font-semibold'
            >
              {keyword}
            </li>
          ))}
        </ul>
      ) : null}
      {closing ? <p className='mt-7 max-w-2xl text-lead text-white/80'>{closing}</p> : null}
    </Panel>
  );
}
