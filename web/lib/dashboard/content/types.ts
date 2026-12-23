import type { Advice, ArticleIssue, Issue, Metrics, SectionCode } from '@siyaha/seo-core';
import type { FaqEntry, HotelTier, Infographic } from '@/lib/content/types';

/** Shapes the content screens read from the admin API. The API validates; these only describe. */
export type ArticleKind = 'guide' | 'history';
export type ArticleStatus = 'draft' | 'published' | 'archived';
export const ARTICLE_STATUSES: readonly ArticleStatus[] = ['draft', 'published', 'archived'];

export interface SavedSource {
  readonly label: string;
  readonly labelAr?: string | undefined;
  readonly url: string;
}
export interface SavedText {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly answer: string;
  readonly focusKeyword: string;
  readonly sections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly figures?: readonly Infographic[];
  }[];
  readonly sources: readonly SavedSource[];
  readonly faq: readonly FaqEntry[];
}
type PerSection<T> = Partial<Record<SectionCode, T>>;

export interface SavedArticle {
  readonly id: string;
  readonly ref: string;
  readonly kind: ArticleKind;
  readonly status: ArticleStatus;
  readonly topicIds: readonly string[];
  readonly attractionIds: readonly string[];
  readonly primaryTourId: string;
  readonly author?: string;
  readonly series?: { readonly id: string; readonly part: number };
  readonly photos: readonly string[];
  readonly reviewAt: string;
  readonly texts: PerSection<SavedText>;
}
export interface ArticleDetail {
  readonly article: SavedArticle;
  readonly issues: readonly ArticleIssue[];
  readonly holders: PerSection<{ readonly id: string; readonly title: string }>;
}
export interface ArticleRow {
  readonly id: string;
  readonly ref: string;
  readonly kind: ArticleKind;
  readonly status: ArticleStatus;
  readonly primaryTourId: string;
  readonly reviewAt: string;
  readonly updatedAt: string;
  readonly texts: PerSection<{ readonly slug: string; readonly title: string }>;
}

export interface MediaItem {
  readonly id: string;
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly alt: { readonly en: string; readonly ar: string };
  readonly pages: readonly string[];
  readonly origin: string;
}

export interface PackageText {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly metaDescription?: string;
  readonly itinerary: readonly { readonly title: string; readonly description: string }[];
  readonly included: readonly string[];
  readonly excluded: readonly string[];
  readonly faq: readonly FaqEntry[];
}
export interface SavedPackage {
  readonly id: string;
  readonly ref: string;
  readonly status: 'draft' | 'published';
  readonly days: number;
  readonly nights: number;
  readonly dayTourIds: readonly (string | null)[];
  readonly tiers: readonly { readonly tier: HotelTier; readonly fromPriceMinor?: number }[];
  readonly texts: PerSection<PackageText>;
}

export type JobStep = 'research' | 'outline' | 'sections' | 'faq' | 'figure' | 'translate' | 'saved';
export interface WritingJob {
  readonly id: string;
  readonly title: string;
  readonly status: 'queued' | 'running' | 'done' | 'failed';
  readonly step: { readonly name: JobStep; readonly count: number } | null;
  readonly error: string | null;
  readonly articleId: string | null;
  readonly warnings: readonly {
    readonly code: 'number_without_source' | 'number_changed';
    readonly where: string;
    readonly value: string;
  }[];
}
export interface WriterState {
  readonly configured: boolean;
  readonly budget: { readonly spentCents: number; readonly limitCents: number };
  readonly jobs: readonly WritingJob[];
}

export interface TaskState {
  readonly running: boolean;
  readonly finishedAt: string | null;
  readonly error: string | null;
}
export interface ReportState<T> {
  readonly report: T | null;
  readonly task: TaskState;
}
export interface Totals {
  readonly clicks: number;
  readonly impressions: number;
  readonly ctr: number;
  readonly position: number;
}
export interface Opportunity {
  readonly query: string;
  readonly page: string;
  readonly metrics: Metrics;
  readonly score: number;
  readonly advice: Advice;
  readonly articleId?: string;
}
export interface SearchReport {
  readonly at: string;
  readonly current: Totals;
  readonly previous: Totals;
  readonly days: readonly { readonly date: string; readonly clicks: number }[];
  readonly opportunities: readonly Opportunity[];
  readonly decaying: readonly {
    readonly url: string;
    readonly before: number;
    readonly after: number;
    readonly dropPercent: number;
    readonly topQuery: string;
  }[];
  readonly competing: readonly {
    readonly query: string;
    readonly pages: readonly { readonly url: string; readonly clicks: number; readonly impressions: number }[];
  }[];
}
export interface IndexReport {
  readonly at: string;
  readonly pages: readonly {
    readonly url: string;
    readonly verdict: string;
    readonly coverage: string;
    readonly lastCrawl: string | null;
  }[];
}
export interface AuditReport {
  readonly at: string;
  readonly pages: number;
  readonly closed: boolean;
  readonly found: readonly { readonly url: string; readonly title: string; readonly issues: readonly Issue[] }[];
}
export interface SeoConnection {
  readonly connected: boolean;
  readonly connectedAt: string | null;
  readonly property: string;
  readonly missing: readonly string[];
}

export interface Redirect {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly reason: 'slug_change' | 'manual';
}
export interface PublishingState {
  readonly configured: boolean;
  readonly lastPublishedAt: string | null;
  readonly changes: Readonly<Record<'articles' | 'tours' | 'places' | 'packages' | 'settings', number>>;
}

/** Something to choose from: a tour, a place, a topic, with its name in the dashboard's language. */
export interface Choice {
  readonly id: string;
  readonly name: string;
}
export interface SitePhoto {
  readonly file: string;
  readonly src: string;
  readonly alt: string;
}
/** What the site itself knows, read on the server and handed to the editors. */
export interface EditorOptions {
  readonly tours: readonly Choice[];
  readonly places: readonly Choice[];
  readonly topics: Readonly<Record<ArticleKind, readonly Choice[]>>;
  /** Pages text can link to, in each language, as the code between `[[` and `|`. */
  readonly links: Readonly<Partial<Record<SectionCode, readonly { readonly code: string; readonly title: string }[]>>>;
  readonly sitePhotos: readonly SitePhoto[];
}
