'use client';

import { useSyncExternalStore } from 'react';
import { cn } from '@/lib/cn';

const DEADLINES = [
  { date: '2027-01-31', label: '31 januari', topic: 'Btw-aangifte', body: 'Vierde kwartaal van 2026' },
  { date: '2027-03-01', label: '1 maart', topic: 'Inkomstenbelasting', body: 'Je kunt aangifte doen over 2026' },
  { date: '2027-04-30', label: '30 april', topic: 'Btw-aangifte', body: 'Eerste kwartaal' },
  { date: '2027-05-01', label: '1 mei', topic: 'Inkomstenbelasting', body: 'Aangifte binnen, of uitstel aangevraagd' },
  { date: '2027-07-31', label: '31 juli', topic: 'Btw-aangifte', body: 'Tweede kwartaal' },
  { date: '2027-10-31', label: '31 oktober', topic: 'Btw-aangifte', body: 'Derde kwartaal' },
];

const subscribe = () => () => {};

/** Today in the visitor's time zone, as `YYYY-MM-DD` (the Swedish format). */
const today = () => new Date().toLocaleDateString('sv-SE');

/** Marks the next deadline in the browser; the page itself is prerendered. */
export function FiscalCalendar() {
  const now = useSyncExternalStore(subscribe, today, () => null);
  const next = now ? DEADLINES.find((deadline) => deadline.date >= now) : undefined;

  return (
    <ol className='stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {DEADLINES.map((deadline) => (
        <li
          key={deadline.date}
          className={cn(
            'rounded-3xl border-2 p-6',
            deadline === next ? 'border-brand' : 'border-white/20',
          )}
        >
          <p className='mb-2 flex items-center justify-between gap-3'>
            <time dateTime={deadline.date} className='text-[1.5rem] font-extrabold tracking-[-.02em]'>
              {deadline.label}
            </time>
            {deadline === next ? (
              <span className='rounded-full bg-brand px-3 py-1 text-[13.5px] font-semibold text-brand-fg'>
                Eerstvolgende
              </span>
            ) : null}
          </p>
          <p className='font-semibold text-accent'>{deadline.topic}</p>
          <p className='text-white/75'>{deadline.body}</p>
        </li>
      ))}
    </ol>
  );
}
