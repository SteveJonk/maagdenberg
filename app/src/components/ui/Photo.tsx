import Image from '@/components/ui/Image';
import { cn } from '@/lib/cn';

type PhotoProps = {
  src: string;
  alt: string;
  /** Aspect ratio, corners and shadow. */
  className?: string;
  /** For the photo in a page's hero, which is above the fold. */
  preload?: boolean;
};

/** Photo in a rounded frame that wipes open when it scrolls into view. */
export function Photo({ src, alt, className, preload }: PhotoProps) {
  return (
    <div
      className={cn(
        'reveal-img relative overflow-hidden rounded-4xl',
        'bg-linear-135/srgb from-inverse to-accent-strong',
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes='(min-width: 1180px) 560px, (min-width: 1024px) 50vw, 100vw'
        className='object-cover'
      />
    </div>
  );
}
