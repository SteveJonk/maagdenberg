import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Wrap } from '@/components/ui/Wrap';
import { getSiteInformation } from '@/sanity/site-information';

export async function generateMetadata(): Promise<Metadata> {
  const { interfaceText } = await getSiteInformation();
  return { title: interfaceText.notFoundMetaTitle };
}

export default async function NotFound() {
  const { interfaceText: text } = await getSiteInformation();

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
