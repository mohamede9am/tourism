/** Raised for any answer that is not a success, carrying the API's own error code. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

const PROXY = '/dashboard/api/proxy';

interface Options {
  readonly method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly body?: unknown;
}

/**
 * The one way the dashboard talks to the API: through the web server's proxy, which adds the session's credentials.
 * The browser never holds the API token. A lost session sends the visitor back to the sign-in page.
 */
export const api = async <T>(path: string, { method = 'GET', body }: Options = {}): Promise<T> => {
  const response = await fetch(`${PROXY}${path}`, {
    method,
    ...(body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  return read<T>(response);
};

/** Sends a photo as it is, not wrapped in a form. */
export const upload = async <T>(path: string, file: File): Promise<T> =>
  read<T>(await fetch(`${PROXY}${path}`, { method: 'POST', headers: { 'Content-Type': file.type }, body: file }));

const read = async <T>(response: Response): Promise<T> => {
  if (response.status === 401) {
    window.location.assign('/dashboard/login');
    throw new ApiError(401, 'unauthorized');
  }
  if (response.status === 204) return undefined as T;
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const code = (data as { error?: { code?: string } } | null)?.error?.code ?? 'failed';
    throw new ApiError(response.status, code);
  }
  return data as T;
};

/** Builds `?a=1&b=2` from the defined values only. */
export const query = (params: Readonly<Record<string, string | number | undefined>>): string => {
  const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== '');
  return entries.length ? `?${new URLSearchParams(entries.map(([key, value]) => [key, String(value)]))}` : '';
};
