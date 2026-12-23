import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { HttpError } from '../../infra/http';
import { seal, unseal } from '../../infra/seal';
import {
  authorizeUrl,
  exchangeCode,
  GoogleAuthError,
  refreshTokenSource,
  serviceAccountSource,
  type FetchLike,
  type TokenSource,
} from './google-auth';
import { SEARCH_CONSOLE_SCOPE, searchConsole, type SearchConsole } from './search-console';
import type { SeoConfig, SeoStore } from './seo.types';

/**
 * "Connect with Google", ported from Hena: the owner of the property allows us once and we keep the sign-in, sealed.
 * Google sends the person back to a dashboard page, which hands us the one-time code.
 */
const STATE_TTL_MS = 10 * 60_000;
export const CALLBACK_PATH = '/dashboard/google';

export interface SeoDeps {
  readonly config: SeoConfig;
  readonly store: SeoStore;
  readonly fetch: FetchLike;
  readonly now: () => Date;
}

const sha256 = (text: string): string => createHash('sha256').update(text).digest('hex');
const sameHash = (a: string, b: string): boolean => timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
const redirectUri = (config: SeoConfig): string => `${config.siteUrl}${CALLBACK_PATH}`;
const refuse = (reason: string): HttpError => new HttpError(409, `google_${reason}`, `Google sign-in: ${reason}`);

/** The settings "Connect with Google" still needs, by name. */
export const missingForConnect = (config: SeoConfig): string[] =>
  [
    ['GOOGLE_OAUTH_CLIENT_ID', config.clientId],
    ['GOOGLE_OAUTH_CLIENT_SECRET', config.clientSecret],
    ['SECRETS_KEY', config.secretsKey],
    ['SEARCH_CONSOLE_PROPERTY', config.property],
  ].flatMap(([name, value]) => (value ? [] : [name ?? '']));

export const startConnect = async ({ config, store, now }: SeoDeps): Promise<string> => {
  if (missingForConnect(config).length > 0) throw refuse('not_configured');
  const state = randomBytes(32).toString('base64url');
  // Only the state's hash is kept, so reading the database cannot finish somebody's sign-in.
  await store.write('pending', { stateHash: sha256(state), expiresAt: now().getTime() + STATE_TTL_MS });
  return authorizeUrl({
    clientId: config.clientId,
    redirectUri: redirectUri(config),
    state,
    scope: SEARCH_CONSOLE_SCOPE,
  });
};

/** An owner or a full user can do all we need; Google answers 403 or 404 for a property the account cannot see. */
const assertAccess = async ({ fetch: doFetch, config }: SeoDeps, accessToken: string): Promise<void> => {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(config.property)}`;
  const response = await doFetch(url, {
    method: 'GET',
    headers: { authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(10_000),
  });
  const site = (await response.json().catch(() => ({}))) as { permissionLevel?: string };
  if (!['siteOwner', 'siteFullUser'].includes(site.permissionLevel ?? '')) throw refuse('not_owner');
};

const takePending = async ({ store, now }: SeoDeps, state: string): Promise<void> => {
  const pending = await store.read('pending');
  if (!pending || !sameHash(pending.stateHash, sha256(state))) throw refuse('expired');
  await store.clear('pending');
  if (pending.expiresAt <= now().getTime()) throw refuse('expired');
};

export const finishConnect = async (deps: SeoDeps, input: { state: string; code: string }): Promise<void> => {
  await takePending(deps, input.state);
  try {
    const answer = await exchangeCode(deps.fetch, deps.config, {
      code: input.code,
      redirectUri: redirectUri(deps.config),
    });
    // The person can untick a permission on Google's page; without this one the connection is useless.
    if (!answer.scopes.includes(SEARCH_CONSOLE_SCOPE)) throw refuse('missing_scope');
    await assertAccess(deps, answer.accessToken);
    const sealed = seal(deps.config.secretsKey, answer.refreshToken);
    await deps.store.write('connection', { sealed, connectedAt: deps.now().toISOString() });
  } catch (error) {
    if (error instanceof GoogleAuthError)
      throw refuse(error.reason === 'no_refresh_token' ? 'no_refresh_token' : 'failed');
    throw error;
  }
};

const tokensOf = async (deps: SeoDeps): Promise<TokenSource | null> => {
  const google = { fetch: deps.fetch, now: () => deps.now().getTime() };
  const connection = await deps.store.read('connection');
  const refreshToken = connection && unseal(deps.config.secretsKey, connection.sealed);
  if (refreshToken) return refreshTokenSource(google, deps.config, refreshToken);
  if (deps.config.serviceAccountJson)
    return serviceAccountSource(google, deps.config.serviceAccountJson, SEARCH_CONSOLE_SCOPE);
  return null;
};

/** Search Console for the connected account. The owner's own sign-in wins over a service account. */
export const connectedConsole = async (deps: SeoDeps): Promise<SearchConsole> => {
  const tokens = deps.config.property ? await tokensOf(deps) : null;
  if (!tokens) throw new HttpError(409, 'search_console_not_connected', 'Connect Search Console first');
  return searchConsole(deps.fetch, tokens, deps.config.property);
};

export const connectionState = async (deps: SeoDeps) => {
  const connection = await deps.store.read('connection');
  const readable = connection !== null && unseal(deps.config.secretsKey, connection.sealed) !== null;
  return {
    connected: Boolean(deps.config.property) && (readable || deps.config.serviceAccountJson !== ''),
    connectedAt: readable ? connection.connectedAt : null,
    property: deps.config.property,
    missing: missingForConnect(deps.config),
    indexNow: deps.config.indexNowKey !== '',
  };
};
