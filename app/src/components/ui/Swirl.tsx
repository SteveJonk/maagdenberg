import { cn } from '@/lib/cn';

type SwirlProps = {
  width: number;
  /** Position, colour (`text-*`), opacity and rotation. */
  className?: string;
  /** Moves the shape along with the scroll, see `ScrollEffects`. */
  drift?: number;
};

/** The decorative brush stroke from the logo. */
export function Swirl({ width, className, drift }: SwirlProps) {
  return (
    <svg
      data-drift={drift}
      width={width}
      viewBox='0 0 460 330'
      fill='none'
      stroke='currentColor'
      strokeLinecap='round'
      aria-hidden='true'
      className={cn(
        'pointer-events-none absolute',
        drift !== undefined && 'transition-transform duration-150 ease-linear',
        className,
      )}
    >
      <path
        d='M14 196C58 56 214 6 336 52c96 36 128 150 62 214-54 52-142 40-178-12'
        strokeWidth='17'
      />
      <path d='M96 262c44 46 136 54 190 4' strokeWidth='11' opacity='.55' />
    </svg>
  );
}
