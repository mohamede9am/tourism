import type { Advice, Issue, Metrics } from '@siyaha/seo-core';

/** One search people made, with what we should do about it. */
export interface Opportunity {
  readonly query: string;
  readonly page: string;
  readonly metrics: Metrics;
  readonly previous: Pick<Metrics, 'clicks' | 'impressions'>;
  readonly score: number;
  readonly advice: Advice;
  /** The article written for this search, if one was. */
  readonly articleId?: string;
}

export interface Totals {
  readonly clicks: number;
  readonly impressions: number;
  readonly ctr: number;
  readonly position: number;
}

export interface DecayingPage {
  readonly url: string;
  readonly before: number;
  readonly after: number;
  readonly dropPercent: number;
  /** The search that brought most of its clicks before: what a refresh should keep. */
  readonly topQuery: string;
}

export interface CompetingPages {
  readonly query: string;
  readonly impressions: number;
  /** Strongest first: the first one is the page to keep. */
  readonly pages: readonly { url: string; clicks: number; impressions: number; position: number }[];
}

/** Everything one reading of Search Console gave, kept so the screen opens without asking Google again. */
export interface SearchReport {
  readonly at: string;
  readonly period: { readonly startDate: string; readonly endDate: string };
  readonly current: Totals;
  readonly previous: Totals;
  readonly days: readonly { date: string; clicks: number; impressions: number }[];
  readonly opportunities: readonly Opportunity[];
  readonly decaying: readonly DecayingPage[];
  readonly competing: readonly CompetingPages[];
}

export interface IndexRecord {
  readonly url: string;
  /** Google's word: PASS is indexed. */
  readonly verdict: string;
  readonly coverage: string;
  readonly lastCrawl: string | null;
  readonly checkedAt: string;
}

export interface AuditedPage {
  readonly url: string;
  readonly title: string;
  readonly issues: readonly Issue[];
}

export interface AuditReport {
  readonly at: string;
  readonly pages: number;
  /** The whole site is closed to search engines, as a preview copy is. Said once, not on every page. */
  readonly closed: boolean;
  /** Pages with something to fix, the ones with errors first. */
  readonly found: readonly AuditedPage[];
}

export interface PendingConnect {
  readonly stateHash: string;
  readonly expiresAt: number;
}

export interface Connection {
  /** The refresh token, encrypted with the server's own key. */
  readonly sealed: string;
  readonly connectedAt: string;
}

/** What the module keeps, each under its own key. */
export interface SeoDocuments {
  readonly search: SearchReport;
  readonly index: { readonly at: string; readonly pages: readonly IndexRecord[] };
  readonly audit: AuditReport;
  readonly pending: PendingConnect;
  readonly connection: Connection;
}
export type SeoKey = keyof SeoDocuments;

export interface SeoStore {
  read<K extends SeoKey>(key: K): Promise<SeoDocuments[K] | null>;
  write<K extends SeoKey>(key: K, value: SeoDocuments[K]): Promise<void>;
  clear(key: SeoKey): Promise<void>;
}

/** Read from the server's environment only. The dashboard learns which are missing, never what they hold. */
export interface SeoConfig {
  readonly siteUrl: string;
  /** The property as Search Console names it: `sc-domain:example.com` or `https://example.com/`. */
  readonly property: string;
  readonly clientId: string;
  readonly clientSecret: string;
  readonly serviceAccountJson: string;
  /** Encrypts the saved Google sign-in. */
  readonly secretsKey: string;
  readonly indexNowKey: string;
}
