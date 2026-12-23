import {
  aggregateRows,
  dropPercent,
  holderOf,
  isDecaying,
  recommend,
  sameAddress,
  scoreOpportunity,
  type KeywordHolder,
  type SearchRow,
} from '@siyaha/seo-core';
import type { AnalyticsRow, Period, SearchConsole } from './search-console';
import type { CompetingPages, DecayingPage, Opportunity, SearchReport, Totals } from './seo.types';

const DAY = 24 * 60 * 60 * 1000;
/** The strongest searches are kept; the long tail is noise in a content plan. */
const MAX_OPPORTUNITIES = 500;
const MAX_LISTED = 20;
/** Each page must show at least this often for a search before two pages count as competing for it. */
const MIN_SHARED = 5;

/** Two windows of 28 days, ending three days ago: Search Console's newest days are not final. */
export const periods = (now: Date): { current: Period; previous: Period } => {
  const iso = (daysAgo: number): string => new Date(now.getTime() - daysAgo * DAY).toISOString().slice(0, 10);
  return {
    current: { startDate: iso(30), endDate: iso(3) },
    previous: { startDate: iso(58), endDate: iso(31) },
  };
};

const totalsOf = (row: AnalyticsRow | undefined): Totals => ({
  clicks: row?.clicks ?? 0,
  impressions: row?.impressions ?? 0,
  ctr: row?.ctr ?? 0,
  position: row?.position ?? 0,
});

const asPairs = (rows: readonly AnalyticsRow[]): SearchRow[] =>
  rows.map((row) => ({ ...row, keys: [row.keys[0] ?? '', row.keys[1] ?? ''] as const }));

export interface ReportInput {
  readonly google: SearchConsole;
  readonly now: Date;
  readonly siteUrl: string;
  readonly brandPattern: RegExp;
  /** Every article's title and keyword, with its id, whatever the language. */
  readonly holders: readonly KeywordHolder[];
}

/** What to do about each search: write a page, refresh the one written for it, improve another, or only watch. */
const opportunitiesOf = (current: SearchRow[], previous: SearchRow[], input: ReportInput): Opportunity[] => {
  const before = new Map(aggregateRows(previous).map((row) => [row.query, row.metrics]));
  return aggregateRows(current)
    .map(({ query, page, metrics }): Opportunity => {
      const article = holderOf({ title: query }, input.holders);
      const past = before.get(query) ?? { clicks: 0, impressions: 0 };
      const hasPage = article !== undefined;
      return {
        query,
        page,
        metrics,
        previous: { clicks: past.clicks, impressions: past.impressions },
        score: scoreOpportunity({ current: metrics, previous: past, hasPage }),
        advice: recommend({ query, current: metrics, hasPage, rankingPage: page, brandPattern: input.brandPattern }),
        ...(article ? { articleId: article.id } : {}),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_OPPORTUNITIES);
};

const byPage = (rows: readonly SearchRow[], base: string): Map<string, { clicks: number; topQuery: string }> => {
  const pages = new Map<string, { clicks: number; topQuery: string; best: number }>();
  for (const row of rows) {
    const url = sameAddress(row.keys[1], base);
    const entry = pages.get(url) ?? { clicks: 0, topQuery: '', best: -1 };
    entry.clicks += row.clicks;
    if (row.clicks > entry.best) Object.assign(entry, { best: row.clicks, topQuery: row.keys[0] });
    pages.set(url, entry);
  }
  return pages;
};

/** Pages that lost three clicks in ten or more, the biggest loss first. */
export const decayingPages = (current: SearchRow[], previous: SearchRow[], base: string): DecayingPage[] => {
  const now = byPage(current, base);
  return [...byPage(previous, base)]
    .map(([url, before]) => ({ url, before, after: { clicks: now.get(url)?.clicks ?? 0 } }))
    .filter(({ before, after }) => isDecaying(before, after))
    .sort((a, b) => b.before.clicks - b.after.clicks - (a.before.clicks - a.after.clicks))
    .slice(0, MAX_LISTED)
    .map(({ url, before, after }) => ({
      url,
      before: before.clicks,
      after: after.clicks,
      dropPercent: dropPercent(before, after),
      topQuery: before.topQuery,
    }));
};

const languageOf = (url: string): string => new URL(url).pathname.split('/')[1] ?? '';

/** Searches where two of our pages in one language show up: they split the clicks one page would have had. */
export const competingPages = (rows: SearchRow[]): CompetingPages[] => {
  const groups = new Map<string, SearchRow[]>();
  for (const row of rows) {
    if (row.impressions < MIN_SHARED || !row.keys[1]) continue;
    const key = `${languageOf(row.keys[1])} ${row.keys[0]}`;
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  return [...groups.values()]
    .filter((group) => group.length > 1)
    .map((group) => ({
      query: group[0]?.keys[0] ?? '',
      impressions: group.reduce((sum, row) => sum + row.impressions, 0),
      pages: [...group]
        .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
        .map(({ keys, clicks, impressions, position }) => ({ url: keys[1], clicks, impressions, position })),
    }))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, MAX_LISTED);
};

export const buildSearchReport = async (input: ReportInput): Promise<SearchReport> => {
  const { google, now, siteUrl } = input;
  const { current, previous } = periods(now);
  const [total, pastTotal, days, rows, pastRows] = await Promise.all([
    google.analytics(current, []),
    google.analytics(previous, []),
    google.analytics(current, ['date']),
    google.analytics(current, ['query', 'page']),
    google.analytics(previous, ['query', 'page']),
  ]);
  const [pairs, pastPairs] = [asPairs(rows), asPairs(pastRows)];
  return {
    at: now.toISOString(),
    period: current,
    current: totalsOf(total[0]),
    previous: totalsOf(pastTotal[0]),
    days: days.map((row) => ({ date: row.keys[0] ?? '', clicks: row.clicks, impressions: row.impressions })),
    opportunities: opportunitiesOf(pairs, pastPairs, input),
    decaying: decayingPages(pairs, pastPairs, siteUrl),
    competing: competingPages(pairs),
  };
};
