'use client';

import { useRouter } from 'next/navigation';
import { buttonClass } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

const SUBJECTS = [
  'Administratie uitbesteden',
  'Belastingadvies',
  'Ik start een bedrijf',
  'Financiering of overname',
  'Vastgoed',
  'Iets anders',
] as const;

export type IntakeSubject = (typeof SUBJECTS)[number];

const labelClass = 'mb-2 block text-[15px] font-semibold text-heading';
const fieldClass =
  'w-full rounded-2xl border-2 border-surface-alt bg-surface px-4 py-3 text-[17px] transition focus:border-accent-strong focus:ring-4 focus:ring-accent-strong/15 focus:outline-none';

type IntakeFormProps = {
  subject?: IntakeSubject;
  /** Adds the e-mail address and message fields. */
  extended?: boolean;
};

/**
 * PLACEHOLDER — nothing is sent yet: submitting only goes to the thank-you
 * page, as in the approved design. Connect it before the site goes live.
 */
export function IntakeForm({ subject = SUBJECTS[0], extended = false }: IntakeFormProps) {
  const router = useRouter();

  return (
    <form
      // Only matters before hydration: keeps the answers out of the URL.
      method='post'
      onSubmit={(event) => {
        event.preventDefault();
        router.push('/bedankt');
      }}
    >
      <h3 className='mb-1.5 text-[1.4rem] font-bold text-heading'>Plan een kennismaking</h3>
      <p className='mb-7 text-[15px] text-muted'>We bellen je binnen één werkdag terug.</p>

      <div className='mb-5'>
        <label htmlFor='naam' className={labelClass}>
          Naam
        </label>
        <input
          id='naam'
          name='naam'
          type='text'
          autoComplete='name'
          required
          className={cn(fieldClass, 'min-h-[54px]')}
        />
      </div>
      {extended ? (
        <div className='mb-5'>
          <label htmlFor='email' className={labelClass}>
            E-mailadres
          </label>
          <input
            id='email'
            name='email'
            type='email'
            autoComplete='email'
            required
            className={cn(fieldClass, 'min-h-[54px]')}
          />
        </div>
      ) : null}
      <div className='mb-5'>
        <label htmlFor='tel' className={labelClass}>
          Telefoonnummer
        </label>
        <input
          id='tel'
          name='tel'
          type='tel'
          autoComplete='tel'
          required
          className={cn(fieldClass, 'min-h-[54px]')}
        />
      </div>
      <div className={extended ? 'mb-5' : 'mb-7'}>
        <label htmlFor='onderwerp' className={labelClass}>
          Waar gaat het over?
        </label>
        <select
          id='onderwerp'
          name='onderwerp'
          defaultValue={subject}
          className={cn(fieldClass, 'min-h-[54px]')}
        >
          {SUBJECTS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      {extended ? (
        <div className='mb-7'>
          <label htmlFor='bericht' className={labelClass}>
            Je vraag <span className='font-normal text-muted'>(mag ook leeg blijven)</span>
          </label>
          <textarea id='bericht' name='bericht' rows={3} className={fieldClass} />
        </div>
      ) : null}
      <button type='submit' className={buttonClass('primary', 'md', 'w-full justify-center')}>
        Verstuur
        <Icon name='arrow' strokeWidth={2.4} />
      </button>
    </form>
  );
}
