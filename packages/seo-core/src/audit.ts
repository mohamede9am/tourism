/** On-page checks for the dashboard's page audit and the pre-publish gate. Pure: the caller extracts the facts. */
export type IssueLevel = 'error' | 'warning';

export type IssueCode =
  | 'title_missing'
  | 'title_short'
  | 'title_long'
  | 'description_missing'
  | 'description_short'
  | 'description_long'
  | 'h1_missing'
  | 'h1_multiple'
  | 'canonical_missing'
  | 'canonical_mismatch'
  | 'hreflang_not_reciprocal'
  | 'hreflang_missing_self'
  | 'thin_content'
  | 'images_without_alt'
  | 'no_internal_links'
  | 'orphan_page'
  | 'no_call_to_action'
  | 'keyword_not_in_title'
  | 'noindex_in_sitemap'
  | 'page_unreachable';

export interface Issue {
  readonly code: IssueCode;
  readonly level: IssueLevel;
  readonly value?: number | string;
}

export interface PageFacts {
  readonly url: string;
  readonly title: string;
  readonly description: string;
  readonly h1Count: number;
  readonly canonical: string;
  /** hreflang -> URL as written on this page. */
  readonly hreflang: Readonly<Record<string, string>>;
  /** This page's own hreflang value. */
  readonly ownHreflang: string;
  /** For each alternate URL, the hreflang map found on that page. Missing key = that page was not checked. */
  readonly alternatesOf?: Readonly<Record<string, Readonly<Record<string, string>>>>;
  readonly wordCount: number;
  readonly imagesWithoutAlt: number;
  readonly internalLinksOut: number;
  readonly internalLinksIn: number;
  /** Articles must point at one tour or the trip planner. */
  readonly requiresCallToAction: boolean;
  readonly hasCallToAction: boolean;
  readonly targetKeyword?: string;
  readonly minWords: number;
}

// Character limits are a proxy for what fits on a results page; Arabic and Latin lines truncate at similar widths.
export const TITLE_RANGE = { min: 30, max: 60 } as const;
export const DESCRIPTION_RANGE = { min: 70, max: 160 } as const;

const lengthIssues = (
  text: string,
  range: { min: number; max: number },
  codes: { missing: IssueCode; short: IssueCode; long: IssueCode },
): Issue[] => {
  const length = Array.from(text.trim()).length;
  if (!length) return [{ code: codes.missing, level: 'error' }];
  if (length < range.min) return [{ code: codes.short, level: 'warning', value: length }];
  if (length > range.max) return [{ code: codes.long, level: 'warning', value: length }];
  return [];
};

const normalise = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/\s+/g, ' ');

type Check = (page: PageFacts) => Issue[];

const one = (when: boolean, issue: Issue): Issue[] => (when ? [issue] : []);

const textChecks: Check = (page) => [
  ...lengthIssues(page.title, TITLE_RANGE, { missing: 'title_missing', short: 'title_short', long: 'title_long' }),
  ...lengthIssues(page.description, DESCRIPTION_RANGE, {
    missing: 'description_missing',
    short: 'description_short',
    long: 'description_long',
  }),
];

const headingChecks: Check = (page) => [
  ...one(page.h1Count === 0, { code: 'h1_missing', level: 'error' }),
  ...one(page.h1Count > 1, { code: 'h1_multiple', level: 'warning', value: page.h1Count }),
];

const canonicalChecks: Check = (page) => {
  if (!page.canonical) return [{ code: 'canonical_missing', level: 'error' }];
  return one(page.canonical !== page.url, { code: 'canonical_mismatch', level: 'error', value: page.canonical });
};

const hreflangChecks: Check = (page) => {
  const alternates = Object.entries(page.hreflang).filter(([key]) => key !== 'x-default');
  const missingSelf = alternates.length > 0 && page.hreflang[page.ownHreflang] !== page.url;
  const notReturned = alternates
    .map(([, url]) => url)
    .filter((url) => {
      const theirs = page.alternatesOf?.[url];
      return url !== page.url && theirs !== undefined && !Object.values(theirs).includes(page.url);
    });
  return [
    ...one(missingSelf, { code: 'hreflang_missing_self', level: 'error' }),
    ...notReturned.map((url): Issue => ({ code: 'hreflang_not_reciprocal', level: 'error', value: url })),
  ];
};

const contentChecks: Check = (page) => [
  ...one(page.wordCount < page.minWords, { code: 'thin_content', level: 'warning', value: page.wordCount }),
  ...one(page.imagesWithoutAlt > 0, { code: 'images_without_alt', level: 'warning', value: page.imagesWithoutAlt }),
  ...one(page.requiresCallToAction && !page.hasCallToAction, { code: 'no_call_to_action', level: 'error' }),
];

const linkChecks: Check = (page) => [
  ...one(page.internalLinksOut === 0, { code: 'no_internal_links', level: 'warning' }),
  ...one(page.internalLinksIn === 0, { code: 'orphan_page', level: 'error' }),
];

const keywordChecks: Check = (page) => {
  const keyword = page.targetKeyword;
  if (!keyword) return [];
  return one(!normalise(page.title).includes(normalise(keyword)), {
    code: 'keyword_not_in_title',
    level: 'warning',
    value: keyword,
  });
};

/** Each group of checks is independent; a new check is a new function added to this list. */
const CHECKS: readonly Check[] = [
  textChecks,
  headingChecks,
  canonicalChecks,
  hreflangChecks,
  contentChecks,
  linkChecks,
  keywordChecks,
];

export const auditPage = (page: PageFacts): Issue[] => CHECKS.flatMap((check) => check(page));

/** A page with any error may not be published. */
export const blocksPublishing = (issues: readonly Issue[]): boolean => issues.some((issue) => issue.level === 'error');

export interface KeywordOwner {
  readonly keyword: string;
  readonly url: string;
}

/** Keywords claimed by more than one page: the pages would compete with each other in search. */
export const keywordConflicts = (owners: readonly KeywordOwner[]): { keyword: string; urls: string[] }[] => {
  const byKeyword = new Map<string, Set<string>>();
  for (const { keyword, url } of owners) {
    const key = normalise(keyword).trim();
    if (!key) continue;
    byKeyword.set(key, (byKeyword.get(key) ?? new Set()).add(url));
  }
  return [...byKeyword.entries()]
    .filter(([, urls]) => urls.size > 1)
    .map(([keyword, urls]) => ({ keyword, urls: [...urls].sort() }));
};
