import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Wrap } from '@/components/ui/Wrap';
import { SITE_DEFAULTS } from '@/lib/site';

// Static for now, like the layout.
const text = SITE_DEFAULTS.interfaceText;

export default function NotFound() {
  return (
    <main id='main' className='bg-linear-to-b/srgb from-surface-alt to-surface py-24 lg:py-32'>
      <Wrap>
        <Eyebrow>{text.notFoundEyebrow}</Eyebrow>
        <h1 className='mb-6 text-h1 text-heading'>{text.notFoundTitle}</h1>
        <p className='mb-9 max-w-[36rem] text-[1.15rem] text-muted'>{text.notFoundBody}</p>
        <Button href='/' variant='outline'>
          {text.notFoundButtonLabel}
        </Button>
      </Wrap>
    </main>
  );
}
