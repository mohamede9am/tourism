/**
 * Search Console opportunity scoring, ported from alkottab (api/src/services/seoOps/opportunityScoring.js).
 * Changes: the brand pattern is a parameter, reasons are codes with values (the dashboard words them per language),
 * and a page type that should own the query is recognised by a caller-supplied test.
 */
export const DEMAND_FLOOR = 5;

const EXPECTED_CTR = [0.28, 0.15, 0.11, 0.08, 0.07, 0.05, 0.04, 0.03, 0.03, 0.025] as const;

export interface Metrics {
  readonly clicks: number;
  readonly impressions: number;
  readonly ctr: number;
  readonly position: number;
}

export const expectedCtr = (position: number): number => {
  if (!position || position < 1) return 0;
  return EXPECTED_CTR[Math.round(position) - 1] ?? 0.01;
};

const positionWeight = (position: number): number => {
  if (position >= 4 && position <= 15) return 1;
  if (position > 15 && position <= 30) return 0.6;
  if (position < 4) return 0.4;
  return 0.3;
};

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

/** 0 to 100: demand 40, striking distance 30, CTR gap 15, growth 15. */
export const scoreOpportunity = (input: {
  current: Metrics;
  previous: Pick<Metrics, 'impressions'>;
  hasPage: boolean;
}): number => {
  const { current, previous, hasPage } = input;
  if (current.impressions < DEMAND_FLOOR) return 0;
  const demand = clamp(Math.log10(current.impressions + 1) / 3, 0, 1);
  const expected = expectedCtr(current.position);
  const ctrGap = hasPage && expected ? clamp((expected - current.ctr) / expected, 0, 1) : 0.5;
  const growth = clamp((current.impressions - previous.impressions) / Math.max(previous.impressions, 1), -1, 1);
  return Math.round(demand * 40 + positionWeight(current.position) * 30 + ctrGap * 15 + ((growth + 1) / 2) * 15);
};

export type Recommendation = 'create' | 'refresh' | 'improve' | 'monitor';
export type ReasonCode = 'brand_query' | 'low_demand' | 'existing_page_ranks' | 'other_page_ranks' | 'content_gap';

export interface Advice {
  readonly recommendation: Recommendation;
  readonly reason: ReasonCode;
  readonly values: Readonly<Record<string, string | number>>;
}

export interface RecommendInput {
  readonly query: string;
  readonly current: Metrics;
  /** True when a page of ours was written for this query. */
  readonly hasPage: boolean;
  /** The URL that ranks now, if any. */
  readonly rankingPage?: string;
  readonly brandPattern: RegExp;
}

const ARABIC_MARKS = /[\u064B-\u0652]/g;
export const isBrandQuery = (query: string, brandPattern: RegExp): boolean =>
  brandPattern.test(query.replace(ARABIC_MARKS, ''));

export const recommend = (input: RecommendInput): Advice => {
  const { query, current, hasPage, rankingPage = '', brandPattern } = input;
  const position = Number(current.position.toFixed(1));
  const values = { impressions: current.impressions, position };
  if (isBrandQuery(query, brandPattern)) return { recommendation: 'monitor', reason: 'brand_query', values };
  if (current.impressions < DEMAND_FLOOR) {
    return { recommendation: 'monitor', reason: 'low_demand', values: { ...values, floor: DEMAND_FLOOR } };
  }
  if (hasPage && current.position <= 20) return { recommendation: 'refresh', reason: 'existing_page_ranks', values };
  if (rankingPage && !hasPage && current.position <= 10) {
    const path = rankingPage.replace(/^https?:\/\/[^/]+/, '');
    return { recommendation: 'improve', reason: 'other_page_ranks', values: { ...values, path } };
  }
  return { recommendation: 'create', reason: 'content_gap', values };
};

export interface SearchRow {
  /** [query, page] */
  readonly keys: readonly [string, string];
  readonly clicks: number;
  readonly impressions: number;
  readonly position: number;
}

export interface QuerySummary {
  readonly query: string;
  readonly page: string;
  readonly metrics: Metrics;
}

/** Search Console rows by query and page, folded to one row per query with its strongest page. */
export const aggregateRows = (rows: readonly SearchRow[]): QuerySummary[] => {
  const byQuery = new Map<string, { clicks: number; impressions: number; weighted: number; pages: SearchRow[] }>();
  for (const row of rows) {
    const [query] = row.keys;
    const entry = byQuery.get(query) ?? { clicks: 0, impressions: 0, weighted: 0, pages: [] };
    entry.clicks += row.clicks;
    entry.impressions += row.impressions;
    entry.weighted += row.position * row.impressions;
    entry.pages.push(row);
    byQuery.set(query, entry);
  }
  return [...byQuery.entries()].map(([query, entry]) => {
    const top = [...entry.pages].sort((a, b) => b.impressions - a.impressions)[0];
    return {
      query,
      page: top?.keys[1] ?? '',
      metrics: {
        clicks: entry.clicks,
        impressions: entry.impressions,
        ctr: entry.impressions ? entry.clicks / entry.impressions : 0,
        position: entry.impressions ? entry.weighted / entry.impressions : 0,
      },
    };
  });
};

/** Content decay, ported from alkottab: enough clicks before, and at least 30% of them gone. */
export const MIN_BASELINE_CLICKS = 10;
export const MIN_DROP = 0.3;

export const isDecaying = (before: { clicks: number }, after: { clicks: number }): boolean =>
  before.clicks >= MIN_BASELINE_CLICKS && (before.clicks - after.clicks) / before.clicks >= MIN_DROP;

export const dropPercent = (before: { clicks: number }, after: { clicks: number }): number =>
  before.clicks ? Math.round(((after.clicks - before.clicks) / before.clicks) * 100) : 0;
