import type { IconName } from '@/components/ui/Icon';

/** The six service pages, in menu order. */
export const SERVICES: { href: string; label: string; icon: IconName }[] = [
  { href: '/administratie', label: 'Administratie', icon: 'clipboard' },
  { href: '/belastingadvies', label: 'Belastingadvies', icon: 'trend' },
  { href: '/financiering', label: 'Financiering', icon: 'coin' },
  { href: '/startersbegeleiding', label: 'Startersbegeleiding', icon: 'bolt' },
  { href: '/vastgoed-investeringen', label: 'Vastgoedinvesteringen', icon: 'house' },
  { href: '/financiele-dienstverlening', label: 'Financiële dienstverlening', icon: 'shield' },
];
