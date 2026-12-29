import { Panel } from '@/components/sections/Panel';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { CheckList } from '@/components/ui/CheckList';
import { RichText } from '@/components/ui/RichText';
import { cn } from '@/lib/cn';
import { toLabeledHref } from '@/lib/links';
import type { BlockProps } from '@/sanity/types';

/** With checks: text on the left, the list on the right. Without: title left, text right. */
export function InfoPanel({ title, body, checks, link, context }: BlockProps<'infoPanel'>) {
  const cta = toLabeledHref(link);
  const isLast = context.index === (context.page.content?.length ?? 0) - 1;
  const hasList = Boolean(checks?.length);

  const text = (
    <div
      className={cn(
        'space-y-[1.15em] text-lead text-muted',
        '[&>p:last-child:not(:first-child)]:font-semibold [&>p:last-child:not(:first-child)]:text-heading',
      )}
    >
      <RichText value={body} />
    </div>
  );
  const arrowLink = cta ? (
    <ArrowLink href={cta.href} className='mt-6'>
      {cta.label}
    </ArrowLink>
  ) : null;

  return (
    <>
      <Panel tone='soft'>
        {hasList ? (
          <div className='grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16'>
            <div>
              <h2 className='mb-4 text-h2 text-heading'>{title}</h2>
              {text}
              {arrowLink}
            </div>
            <CheckList items={checks!} />
          </div>
        ) : (
          <div className='grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
            <h2 className='text-h2 text-heading'>{title}</h2>
            <div>
              {text}
              {arrowLink}
            </div>
          </div>
        )}
      </Panel>
      {/* Room for the wave on top of the footer. */}
      {isLast ? <div className='h-12 lg:h-16' /> : null}
    </>
  );
}
