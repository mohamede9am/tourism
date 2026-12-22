/** IndexNow shares one submission with every engine that takes part (Bing, Yandex and others). Google does not. */
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10_000;

export interface IndexNowPayload {
  readonly host: string;
  readonly key: string;
  readonly keyLocation: string;
  readonly urlList: readonly string[];
}

/** Null when there is nothing to send. URLs on another host are dropped: the protocol rejects the whole batch. */
export const buildIndexNowPayload = (baseUrl: string, key: string, urls: readonly string[]): IndexNowPayload | null => {
  const base = baseUrl.replace(/\/+$/, '');
  const host = new URL(base).host;
  const list = [...new Set(urls.filter(Boolean))]
    .filter((url) => {
      try {
        return new URL(url).host === host;
      } catch {
        return false;
      }
    })
    .slice(0, MAX_URLS);
  if (!list.length) return null;
  return { host, key, keyLocation: `${base}/indexnow-key.txt`, urlList: list };
};

export type FetchLike = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string; signal?: AbortSignal },
) => Promise<{ ok: boolean; status: number }>;

/** True when the engines accepted the batch. Never throws: indexing must not break publishing. */
export const submitIndexNow = async (fetchImpl: FetchLike, payload: IndexNowPayload): Promise<boolean> => {
  try {
    const response = await fetchImpl(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok;
  } catch {
    return false;
  }
};
