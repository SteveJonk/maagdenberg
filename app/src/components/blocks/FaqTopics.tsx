import { FaqItem } from '@/components/ui/FaqItem';
import { Wrap } from '@/components/ui/Wrap';
import { topicId } from '@/lib/links';
import type { BlockProps } from '@/sanity/types';

export function FaqTopics({ topics }: BlockProps<'faqTopics'>) {
  return (
    <section className='pb-10 lg:pb-14'>
      <Wrap className='space-y-14 lg:space-y-20'>
        {topics.map((topic) => (
          <div
            key={topic._key}
            id={topicId(topic.title)}
            className='grid scroll-mt-28 grid-cols-1 items-start gap-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-16'
          >
            <h2 className='reveal text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-extrabold tracking-[-.02em] text-heading lg:sticky lg:top-32'>
              {topic.title}
            </h2>
            <div className='stagger min-w-0 space-y-3'>
              {topic.faqs.map((faq) => (
                <FaqItem key={faq._id} faq={faq} />
              ))}
            </div>
          </div>
        ))}
      </Wrap>
    </section>
  );
}
