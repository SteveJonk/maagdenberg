import { cn } from '@/lib/cn';

const SHAPES = {
  a: 'M0,100 C200,40 430,88 700,70 C980,52 1180,0 1440,38 L1440,100 Z',
  b: 'M0,100 C260,18 520,2 760,34 C1000,66 1230,78 1440,26 L1440,100 Z',
  c: 'M0,100 C300,74 560,96 820,52 C1050,14 1250,4 1440,46 L1440,100 Z',
} as const;

type WaveProps = {
  edge: 'top' | 'bottom';
  shape: keyof typeof SHAPES;
};

/** Curved white edge on a coloured section. */
export function Wave({ edge, shape }: WaveProps) {
  return (
    <svg
      viewBox='0 0 1440 100'
      preserveAspectRatio='none'
      aria-hidden='true'
      className={cn(
        'pointer-events-none absolute left-0 z-1 h-[48px] w-full fill-surface sm:h-[70px] lg:h-[100px]',
        edge === 'top' ? '-top-px rotate-180' : '-bottom-px',
      )}
    >
      <path d={SHAPES[shape]} />
    </svg>
  );
}
