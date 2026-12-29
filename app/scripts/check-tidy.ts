import assert from 'node:assert/strict';
import { tidyPage } from '@/sanity/tidy';
import type { Page } from '@/sanity/types';

const text = (value: string) => ({ _type: 'block', children: [{ _type: 'span', text: value }] });
const blocks = (content: unknown) =>
  tidyPage({ _id: 'p', title: 'Test', content } as unknown as Page).content as unknown as Record<
    string,
    unknown
  >[];

assert.deepEqual(blocks(null), [], 'a page without content has an empty list');
assert.deepEqual(blocks([{ _key: 'a', _type: 'hero', title: ' ' }]), [], 'an empty block goes');
assert.deepEqual(
  blocks([{ _type: 'keyFacts', items: [] }, { _type: 'pageHero', visual: 'photo' }]),
  [],
  'an empty list or a setting alone is no content',
);

const [topics, faqs, body] = blocks([
  { _type: 'topics', title: 'Kop', items: null },
  {
    _type: 'faqs',
    title: 'Vragen',
    faqs: [null, { _id: '1', title: 'Zonder antwoord', answer: [text('')] }, { _id: '2', title: 'V', answer: [text('A')] }],
  },
  {
    _type: 'mediaText',
    body: [text(' '), { _type: 'block', children: [{ text: 'a' }, { text: ' ' }, { text: 'b' }] }],
  },
]);
assert.deepEqual(topics.items, [], 'a missing list is an empty one');
assert.deepEqual((faqs.faqs as { _id: string }[]).map(({ _id }) => _id), ['2'], 'half a question goes');
assert.deepEqual(
  body.body,
  [{ _type: 'block', children: [{ text: 'a' }, { text: ' ' }, { text: 'b' }] }],
  'empty paragraphs go, spaces between words stay',
);

console.log('check:tidy — all assertions passed');
