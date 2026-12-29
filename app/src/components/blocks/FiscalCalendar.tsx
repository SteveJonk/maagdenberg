import { DarkBand } from '@/components/sections/DarkBand';
import { DeadlineList } from '@/components/sections/DeadlineList';
import type { BlockProps } from '@/sanity/types';

export function FiscalCalendar({ title, intro, deadlines }: BlockProps<'fiscalCalendar'>) {
  return (
    <DarkBand>
      <div className='mb-10 max-w-2xl'>
        <h2 className='reveal mb-4 text-h2'>{title}</h2>
        <p className='reveal text-lead text-white/80'>{intro}</p>
      </div>
      <DeadlineList deadlines={deadlines.toSorted((a, b) => a.date.localeCompare(b.date))} />
    </DarkBand>
  );
}
