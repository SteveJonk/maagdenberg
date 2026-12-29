import Image from '@/components/ui/Image';
import { cn } from '@/lib/cn';

/** The site logo. Size it with a height class; the width follows. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src='/images/logo.png'
      alt='van den Maagdenberg Administratie en Advies'
      width={420}
      height={191}
      loading='eager'
      className={cn('w-auto', className)}
    />
  );
}
