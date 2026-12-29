import type { Page } from '@/sanity/types';

/**
 * The studio refuses to publish a page with empty required fields, but content
 * can still arrive incomplete: a space typed as text, a list item that was
 * added and never filled in, a document written through the API, a field that
 * became required later. One such gap must not take the whole page down, so
 * every page passes through here once and the blocks can rely on it:
 *
 *   - blank text is null
 *   - lists never hold empty entries, and are never null themselves
 *   - a block with nothing in it is left out
 *
 * An element without text is hidden by the `:empty` rule in `globals.css`.
 */

/** Lists the blocks loop over. */
const LISTS = ['items', 'people', 'reviews', 'faqs', 'topics', 'deadlines', 'services'];

/** What an entry of a list cannot do without. */
const NEEDS: Record<string, string[]> = {
  faqs: ['title', 'answer'],
  topics: ['title'],
  deadlines: ['date'],
  services: ['title'],
  people: ['name'],
  reviews: ['quote'],
};

/** Settings, not content: a block with only these is still empty. */
const SETTINGS = ['visual', 'listType'];

type Fields = Record<string, unknown>;

const isContent = ([key, value]: [string, unknown]) =>
  !key.startsWith('_') && !SETTINGS.includes(key) && value !== null && value !== undefined;

function tidy(value: unknown, name = ''): unknown {
  if (typeof value === 'string') return value.trim() ? value : null;
  if (Array.isArray(value)) {
    const entries = value.map((entry) => tidy(entry)).filter((entry) => {
      if (entry === null || entry === undefined) return false;
      if (typeof entry !== 'object') return true;
      const fields = entry as Fields;
      return (
        Object.entries(fields).some(isContent) &&
        (NEEDS[name] ?? []).every((key) => fields[key] !== null && fields[key] !== undefined)
      );
    });
    return entries.length ? entries : null;
  }
  if (value && typeof value === 'object') {
    // Rich text: a space between two links is content, an empty paragraph is not.
    if ('_type' in value && value._type === 'block') {
      const children = (value as { children?: { text?: string }[] }).children ?? [];
      return children.some((span) => span.text?.trim()) ? value : null;
    }
    return Object.fromEntries(Object.entries(value).map(([key, field]) => [key, tidy(field, key)]));
  }
  return value;
}

export function tidyPage(page: Page): Page {
  const { content, ...rest } = tidy(page) as Fields & { content: Fields[] | null };

  return {
    ...rest,
    content: (content ?? [])
      // A topic without questions, such as one whose questions were all removed.
      .map((block) =>
        block._type === 'faqTopics' && Array.isArray(block.topics)
          ? { ...block, topics: block.topics.filter((topic: Fields) => topic.faqs) }
          : block,
      )
      .map((block) => ({
        ...block,
        ...Object.fromEntries(
          LISTS.filter((key) => key in block).map((key) => [key, block[key] ?? []]),
        ),
      })),
  } as unknown as Page;
}
