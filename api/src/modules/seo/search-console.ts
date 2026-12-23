import { HttpError } from '../../infra/http';
import { GoogleAuthError, type FetchLike, type TokenSource } from './google-auth';

/** The Search Console calls the dashboard needs, ported from Hena. Submitting the sitemap needs the full scope. */
export const SEARCH_CONSOLE_SCOPE = 'https://www.googleapis.com/auth/webmasters';
const BASE = 'https://searchconsole.googleapis.com';

export interface AnalyticsRow {
  readonly keys: string[];
  readonly clicks: number;
  readonly impressions: number;
  readonly ctr: number;
  readonly position: number;
}

/**
 * Why a call failed, in the three cases the dashboard explains differently. `refused`: reconnect or fix the
 * property. `unavailable`: Google's quota or an outage, so try later. `failed`: anything else.
 */
export type SearchConsoleFailure = 'refused' | 'unavailable' | 'failed';
const STATUS: Record<SearchConsoleFailure, number> = { refused: 409, unavailable: 503, failed: 502 };

const failureOf = (googleStatus: number): SearchConsoleFailure => {
  if (googleStatus === 401 || googleStatus === 403) return 'refused';
  if (googleStatus === 0 || googleStatus === 429 || googleStatus >= 500) return 'unavailable';
  return 'failed';
};

export class SearchConsoleError extends HttpError {
  readonly kind: SearchConsoleFailure;
  constructor(
    readonly googleStatus: number,
    /** Google's own words, for the server's log only. */
    readonly detail: string,
  ) {
    const kind = failureOf(googleStatus);
    super(STATUS[kind], `search_console_${kind}`, `Search Console: ${kind}`);
    this.kind = kind;
  }
}

const isNetworkError = (error: unknown): boolean =>
  error instanceof TypeError || (error instanceof Error && /^(Timeout|Abort)Error$/.test(error.name));

const googleMessage = (text: string): string => {
  try {
    return (JSON.parse(text) as { error?: { message?: string } }).error?.message ?? '';
  } catch {
    return '';
  }
};

export interface Period {
  readonly startDate: string;
  readonly endDate: string;
}

export interface SearchConsole {
  /** `dimensions` decides what `keys` holds, in the same order. */
  analytics(period: Period, dimensions: readonly string[], rowLimit?: number): Promise<AnalyticsRow[]>;
  submitSitemap(url: string): Promise<void>;
  inspect(url: string): Promise<Record<string, unknown>>;
}

interface Call {
  readonly method: 'POST' | 'PUT';
  readonly path: string;
  readonly body?: unknown;
}

const caller = (doFetch: FetchLike, tokens: TokenSource) => {
  /** A refused sign-in is reported as a refused call; no request goes out. */
  const bearer = async (): Promise<string> => {
    try {
      return await tokens.token();
    } catch (error) {
      if (error instanceof GoogleAuthError) throw new SearchConsoleError(401, error.message);
      if (isNetworkError(error)) throw new SearchConsoleError(0, 'Google sign-in did not answer');
      throw error;
    }
  };
  const send = async (call: Call, token: string): Promise<Response> => {
    try {
      return await doFetch(`${BASE}${call.path}`, {
        method: call.method,
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        ...(call.body === undefined ? {} : { body: JSON.stringify(call.body) }),
        signal: AbortSignal.timeout(30_000),
      });
    } catch (error) {
      if (isNetworkError(error)) throw new SearchConsoleError(0, 'Search Console did not answer');
      throw error;
    }
  };
  return async <T>(call: Call): Promise<T> => {
    const response = await send(call, await bearer());
    const text = await response.text();
    if (!response.ok) throw new SearchConsoleError(response.status, googleMessage(text));
    return (text ? JSON.parse(text) : {}) as T;
  };
};

export const searchConsole = (doFetch: FetchLike, tokens: TokenSource, property: string): SearchConsole => {
  const call = caller(doFetch, tokens);
  const site = encodeURIComponent(property);
  return {
    analytics: async (period, dimensions, rowLimit = 25_000) => {
      const answer = await call<{ rows?: AnalyticsRow[] }>({
        method: 'POST',
        path: `/webmasters/v3/sites/${site}/searchAnalytics/query`,
        body: { ...period, dimensions, rowLimit, dataState: 'final' },
      });
      return answer.rows ?? [];
    },
    submitSitemap: async (url) => {
      await call({ method: 'PUT', path: `/webmasters/v3/sites/${site}/sitemaps/${encodeURIComponent(url)}` });
    },
    inspect: async (url) => {
      const answer = await call<{ inspectionResult?: { indexStatusResult?: Record<string, unknown> } }>({
        method: 'POST',
        path: '/v1/urlInspection/index:inspect',
        body: { inspectionUrl: url, siteUrl: property },
      });
      return answer.inspectionResult?.indexStatusResult ?? {};
    },
  };
};
