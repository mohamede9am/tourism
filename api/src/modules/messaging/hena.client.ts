import { z } from 'zod';
import type { HenaConfig } from './messaging.config';

export type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

/** Why Hena did not take a message: its own code, and whether the same call may work later. */
export class HenaError extends Error {
  constructor(
    readonly code: string,
    readonly retryable: boolean,
  ) {
    super(`Hena: ${code}`);
    this.name = 'HenaError';
  }
}

const TIMEOUT_MS = 15_000;
const MAX_PAGES = 5;

const problem = z.object({ code: z.string().max(80), retryable: z.boolean().optional() });

const templates = z.object({
  data: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      language: z.string(),
      status: z.string(),
      parameters: z.object({ values: z.array(z.string()), sendable_by_api: z.boolean() }),
    }),
  ),
  next_cursor: z.string().nullable(),
});
export type HenaTemplate = z.infer<typeof templates>['data'][number];

const started = z.object({ message: z.object({ id: z.string() }), test: z.boolean() });

export interface FirstMessage {
  /** Our own id: Hena sends one message for it however often the call is repeated, and quotes it in its webhooks. */
  readonly reference: string;
  readonly phone: string;
  readonly name: string;
  readonly templateId: string;
  readonly values: readonly string[];
}

export interface HenaClient {
  templates(): Promise<HenaTemplate[]>;
  writeFirst(message: FirstMessage): Promise<{ readonly test: boolean }>;
}

const errorFrom = (status: number, body: unknown): HenaError => {
  const read = problem.safeParse(body);
  const retryable = status >= 500 || status === 429;
  return read.success
    ? new HenaError(read.data.code, read.data.retryable ?? retryable)
    : new HenaError(`http_${status}`, retryable);
};

const shaped = <T>(schema: z.ZodType<T, z.ZodTypeDef, unknown>, body: unknown): T => {
  const read = schema.safeParse(body);
  if (!read.success) throw new HenaError('unexpected_answer', false);
  return read.data;
};

/** The only file that talks to Hena, through its public API (`/api/v1/openapi.json`, checked on 24 December 2026). */
export const createHenaClient = (config: HenaConfig, fetchImpl: FetchLike = fetch): HenaClient => {
  const call = async (path: string, init: RequestInit = {}): Promise<unknown> => {
    let response: Response;
    let body: unknown;
    try {
      response = await fetchImpl(`${config.apiUrl}${path}`, {
        ...init,
        headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json', ...init.headers },
        redirect: 'error',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      body = await response.json().catch(() => null);
    } catch {
      throw new HenaError('unreachable', true);
    }
    if (!response.ok) throw errorFrom(response.status, body);
    return body;
  };

  return {
    templates: async () => {
      const found: HenaTemplate[] = [];
      let cursor: string | null = null;
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const query = new URLSearchParams({ limit: '100', channel_account_id: config.channelId });
        if (cursor) query.set('cursor', cursor);
        const answer: z.infer<typeof templates> = shaped(templates, await call(`/templates?${query.toString()}`));
        found.push(...answer.data);
        cursor = answer.next_cursor;
        if (!cursor) break;
      }
      return found;
    },
    writeFirst: async ({ reference, phone, name, templateId, values }) => {
      const answer = await call('/conversations', {
        method: 'POST',
        headers: { 'Idempotency-Key': reference },
        body: JSON.stringify({
          channel_account_id: config.channelId,
          phone,
          name: name.slice(0, 80),
          tags: ['website-booking'],
          template: { id: templateId, params: values },
          client_reference: reference,
          // Only someone who ticked the box, or told the team so, is ever written to (`due.ts`).
          consent: true,
        }),
      });
      return { test: shaped(started, answer).test };
    },
  };
};
