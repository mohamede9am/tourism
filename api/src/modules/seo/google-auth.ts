import { createSign } from 'node:crypto';
import { z } from 'zod';

/**
 * Google sign-in for Search Console, ported from Hena (modules/seo/google-auth.ts) with Node's own crypto: no Google
 * SDK for the few calls we make. Two ways in: the owner's own "Connect with Google", or a service account.
 */
export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

export class GoogleAuthError extends Error {
  constructor(
    message: string,
    /** `no_refresh_token`: Google allowed the sign-in but sent nothing we can keep. */
    readonly reason: 'refused' | 'no_refresh_token' = 'refused',
  ) {
    super(message);
  }
}

export interface TokenSource {
  token(): Promise<string>;
}

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const AUTHORIZE_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TIMEOUT_MS = 10_000;

const tokenAnswer = z
  .object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_in: z.number(),
    scope: z.string(),
    error: z.string(),
  })
  .partial();
type TokenAnswer = z.infer<typeof tokenAnswer>;

const postToken = async (
  doFetch: FetchLike,
  params: Record<string, string>,
): Promise<{ ok: boolean; status: number; body: TokenAnswer }> => {
  const response = await doFetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params).toString(),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const parsed = tokenAnswer.safeParse(await response.json().catch(() => ({})));
  return { ok: response.ok, status: response.status, body: parsed.success ? parsed.data : {} };
};

interface Fresh {
  readonly token: string;
  readonly expiresIn: number;
}

/**
 * Keeps an access token until a minute before it expires. Calls that need one at the same moment share a single
 * request; a failed request is not kept, so the next call tries again.
 */
const cached = (now: () => number, fetchToken: () => Promise<Fresh>): TokenSource => {
  let kept: { token: string; expiresAt: number } | null = null;
  let pending: Promise<string> | null = null;
  const renew = async (): Promise<string> => {
    try {
      const { token, expiresIn } = await fetchToken();
      kept = { token, expiresAt: now() + expiresIn * 1000 };
      return token;
    } finally {
      pending = null;
    }
  };
  return {
    token: () => {
      if (kept && kept.expiresAt - 60_000 > now()) return Promise.resolve(kept.token);
      pending ??= renew();
      return pending;
    },
  };
};

export interface GoogleDeps {
  readonly fetch: FetchLike;
  readonly now: () => number;
}

export interface OAuthClient {
  readonly clientId: string;
  readonly clientSecret: string;
}

export const refreshTokenSource = (deps: GoogleDeps, client: OAuthClient, refreshToken: string): TokenSource =>
  cached(deps.now, async () => {
    const { ok, status, body } = await postToken(deps.fetch, {
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: client.clientId,
      client_secret: client.clientSecret,
    });
    // invalid_grant: the access was removed in the Google account, or it expired. The owner connects again.
    if (!ok || !body.access_token) throw new GoogleAuthError(`Google refused the sign-in (${body.error ?? status})`);
    return { token: body.access_token, expiresIn: body.expires_in ?? 3600 };
  });

const serviceAccount = z.object({ client_email: z.string().email(), private_key: z.string().min(1) });
type ServiceAccount = z.infer<typeof serviceAccount>;

const encode = (value: object): string => Buffer.from(JSON.stringify(value)).toString('base64url');

/** The signed note Google exchanges for an access token. */
export const signAssertion = (account: ServiceAccount, scope: string, nowSeconds: number): string => {
  const head = encode({ alg: 'RS256', typ: 'JWT' });
  const claims = encode({
    iss: account.client_email,
    scope,
    aud: TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  });
  const signature = createSign('RSA-SHA256').update(`${head}.${claims}`).sign(account.private_key);
  return `${head}.${claims}.${signature.toString('base64url')}`;
};

const readAccount = (json: string): ServiceAccount => {
  try {
    return serviceAccount.parse(JSON.parse(json));
  } catch {
    throw new GoogleAuthError('The Google service account setting is not valid');
  }
};

export const serviceAccountSource = (deps: GoogleDeps, json: string, scope: string): TokenSource => {
  const account = readAccount(json);
  return cached(deps.now, async () => {
    const { ok, status, body } = await postToken(deps.fetch, {
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: signAssertion(account, scope, Math.floor(deps.now() / 1000)),
    });
    if (!ok || !body.access_token) throw new GoogleAuthError(`Google refused the account (${body.error ?? status})`);
    return { token: body.access_token, expiresIn: body.expires_in ?? 3600 };
  });
};

/** Where the owner allows us. `offline` and `consent` make Google return a token we can keep, every time. */
export const authorizeUrl = (input: { clientId: string; redirectUri: string; state: string; scope: string }): string =>
  `${AUTHORIZE_URL}?${new URLSearchParams({
    client_id: input.clientId,
    redirect_uri: input.redirectUri,
    response_type: 'code',
    scope: input.scope,
    state: input.state,
    access_type: 'offline',
    prompt: 'consent',
  })}`;

/** Trades the one-time code for the token we keep and a first access token. */
export const exchangeCode = async (
  doFetch: FetchLike,
  client: OAuthClient,
  input: { code: string; redirectUri: string },
): Promise<{ refreshToken: string; accessToken: string; scopes: string[] }> => {
  const { ok, status, body } = await postToken(doFetch, {
    grant_type: 'authorization_code',
    code: input.code,
    client_id: client.clientId,
    client_secret: client.clientSecret,
    redirect_uri: input.redirectUri,
  });
  if (!ok) throw new GoogleAuthError(`Google refused the code (${body.error ?? status})`);
  if (!body.refresh_token) throw new GoogleAuthError('Google returned no refresh token', 'no_refresh_token');
  return {
    refreshToken: body.refresh_token,
    accessToken: body.access_token ?? '',
    scopes: (body.scope ?? '').split(' ').filter(Boolean),
  };
};
