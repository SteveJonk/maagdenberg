'use client';

import { useSyncExternalStore } from 'react';
import { cn } from '@/lib/cn';

type Deadline = { _key: string; date: string; topic: string; body: string };

/** `2027-01-31` -> `31 januari`. */
const dateLabel = new Intl.DateTimeFormat('nl-NL', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

const subscribe = () => () => {};

/** Today in the visitor's time zone, as `YYYY-MM-DD` (the Swedish format). */
const today = () => new Date().toLocaleDateString('sv-SE');

/** Marks the next deadline in the browser; the page itself is prerendered. */
export function DeadlineList({ deadlines }: { deadlines: Deadline[] }) {
  const now = useSyncExternalStore(subscribe, today, () => null);
  const next = now ? deadlines.find((deadline) => deadline.date >= now) : undefined;

  return (
    <ol className='stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {deadlines.map((deadline) => (
        <li
          key={deadline._key}
          className={cn(
            'rounded-3xl border-2 p-6',
            deadline === next ? 'border-brand' : 'border-white/20',
          )}
        >
          <p className='mb-2 flex items-center justify-between gap-3'>
            <time dateTime={deadline.date} className='text-[1.5rem] font-extrabold tracking-[-.02em]'>
              {dateLabel.format(new Date(deadline.date))}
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
