import type { SiteInformation } from '@/lib/site';
import type { NAVIGATION_QUERY_RESULT, PAGE_QUERY_RESULT } from '@/sanity/sanity.types';

export type Page = NonNullable<PAGE_QUERY_RESULT>;
export type PageBlock = NonNullable<Page['content']>[number];
export type Service = NonNullable<NonNullable<NAVIGATION_QUERY_RESULT>['services']>[number];

/** What a block may need to know about its surroundings. */
export type BlockContext = {
  index: number;
  /** This block's title is the page's <h1>. */
  isMain: boolean;
  page: Page;
  /** The page's own path, `/` for the home page. */
  path: string;
  site: SiteInformation;
};

/** The fields of one block, straight from its fragment in `queries.ts`. */
export type BlockProps<T extends PageBlock['_type']> = Extract<PageBlock, { _type: T }> & {
  context: BlockContext;
};
