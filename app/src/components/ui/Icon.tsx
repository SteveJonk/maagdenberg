import type { ReactNode } from 'react';

/** Line icons from the designs, all on a 24px grid. */
const SHAPES = {
  arrow: <path d='M5 12h14M13 6l6 6-6 6' />,
  check: <path d='M4 12.5l5 5L20 6.5' />,
  chevron: <path d='M6 9l6 6 6-6' />,
  plus: <path d='M12 5v14M5 12h14' />,
  menu: <path d='M4 7h16M4 12h16M4 17h16' />,
  close: <path d='M6 6l12 12M18 6L6 18' />,
  team: (
    <path d='M17 20h5v-2a3 3 0 00-4-2.8M9 20H2v-2a3 3 0 014-2.8m3-2.2a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm7 0a3 3 0 100-6M12 20a3.5 3.5 0 017 0' />
  ),
  pin: (
    <>
      <path d='M12 21s-7-5.6-7-11a7 7 0 0114 0c0 5.4-7 11-7 11z' />
      <circle cx='12' cy='10' r='2.5' />
    </>
  ),
  phone: (
    <path d='M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z' />
  ),
  clock: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 7v5l3 2' />
    </>
  ),
  clipboard: (
    <>
      <path d='M8 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2h-2M9 3h6v3H9z' />
      <path d='M8 11h8M8 15h5' />
    </>
  ),
  trend: (
    <>
      <path d='M3 17l5-5 4 3 7-8' />
      <path d='M15 7h5v5' />
    </>
  ),
  coin: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M14.5 9.5a2.8 2.8 0 00-2.5-1.3c-1.5 0-2.4.8-2.4 1.8 0 2.4 5 1.3 5 3.8 0 1.1-1 1.9-2.6 1.9a2.9 2.9 0 01-2.6-1.4M12 6.6v1.6m0 7.6v1.6' />
    </>
  ),
  bolt: <path d='M13 2L4 14h7l-1 8 9-12h-7z' />,
  house: <path d='M3 10.5L12 4l9 6.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z' />,
  shield: (
    <>
      <path d='M12 3l8 4v5c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V7z' />
      <path d='M9 12l2.2 2.2L15 10' />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof SHAPES;

type IconProps = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export function Icon({ name, size = 20, strokeWidth = 2, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      className={className}
    >
      {SHAPES[name]}
    </svg>
  );
}
