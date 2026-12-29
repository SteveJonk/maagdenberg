import { Button, type ButtonProps } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { toLabeledHref, type SanityLabeledLink } from '@/lib/links';

type CtaButtonProps = Pick<ButtonProps, 'variant' | 'size' | 'className'> & {
  cta: SanityLabeledLink | null;
  arrow?: boolean;
};

/** A `cta` from the CMS as a button; nothing when it is empty or its page is gone. */
export function CtaButton({ cta, arrow, ...props }: CtaButtonProps) {
  const link = toLabeledHref(cta);
  if (!link) return null;

  return (
    <Button href={link.href} {...props}>
      {link.label}
      {arrow ? <Icon name='arrow' strokeWidth={2.4} /> : null}
    </Button>
  );
}
