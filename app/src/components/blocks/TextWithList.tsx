import { SplitSection } from '@/components/sections/SplitSection';
import { CheckList } from '@/components/ui/CheckList';
import { RichText } from '@/components/ui/RichText';
import type { BlockProps } from '@/sanity/types';

export function TextWithList({ title, body, listType, listTitle, items }: BlockProps<'textWithList'>) {
  // A titled list of benefits sits in its own panel, level with the text.
  const panel = listType === 'benefits' && Boolean(listTitle);

  return (
    <SplitSection
      title={title}
      alignTop={panel}
      aside={
        !items.length ? null : panel ? (
          <div className='rounded-4xl bg-surface-alt p-8 lg:p-10'>
            <h2 className='mb-6 text-[1.5rem] font-extrabold tracking-[-.02em] text-heading'>
              {listTitle}
            </h2>
            <CheckList items={items.map((item) => item.text)} />
          </div>
        ) : (
          <>
            {listTitle ? (
              <h3 className='mb-4 text-[1.2rem] font-bold text-heading'>{listTitle}</h3>
            ) : null}
            {listType === 'benefits' ? (
              <CheckList items={items.map((item) => item.text)} />
            ) : listType === 'topics' ? (
              <ul className='divide-y-2 divide-surface-alt border-y-2 border-surface-alt'>
                {items.map((item) => (
                  <li key={item._key} className='py-3.5 font-semibold text-heading'>
                    {item.text}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className='stagger grid gap-4'>
                {items.map((item) => (
                  <li key={item._key} className='rounded-2xl bg-surface-alt px-6 py-5'>
                    <strong className='mb-1 block text-[1.12rem] font-bold text-heading'>
                      {item.text}
                    </strong>
                    <div className='text-muted'>
                      <RichText value={item.description} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )
      }
    >
      <RichText value={body} />
    </SplitSection>
  );
}
