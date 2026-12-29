'use client';

import { useEffect } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { Wrap } from '@/components/ui/Wrap';

/** Shown inside the normal header and footer when a page cannot be drawn. */
export default function ErrorPage({
  error,
  unstable_retry: retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id='main' className='bg-linear-to-b/srgb from-surface-alt to-surface py-24 lg:py-32'>
      <Wrap>
        <h1 className='mb-6 text-h1 text-heading'>Deze pagina laadt nu niet</h1>
        <p className='mb-9 max-w-[36rem] text-[1.15rem] text-muted'>
          Er ging iets mis aan onze kant. Probeer het opnieuw, of kom later terug.
        </p>
        <button type='button' onClick={retry} className={buttonClass('primary', 'md')}>
          Opnieuw proberen
        </button>
      </Wrap>
    </main>
  );
}
