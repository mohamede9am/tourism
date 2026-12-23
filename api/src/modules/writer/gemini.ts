import { z } from 'zod';
import { AiError, type AiClient, type AiUsage, type GroundedClaim } from './ai.types';

/**
 * Google's Gemini over its REST API, ported from Hena (editorial/gemini.ts). Added here: `research`, which keeps the
 * link between each sentence and the pages the search found it on, so an article's facts arrive with their sources.
 */
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';
const TIMEOUT_MS = 120_000;
const RETRY = new Set([429, 500, 503]);
const TRIES = 3;

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

const answerShape = z.object({
  candidates: z
    .array(
      z.object({
        content: z.object({ parts: z.array(z.object({ text: z.string().optional() })).optional() }).optional(),
        finishReason: z.string().optional(),
        groundingMetadata: z
          .object({
            groundingChunks: z
              .array(z.object({ web: z.object({ uri: z.string(), title: z.string().optional() }).optional() }))
              .optional(),
            groundingSupports: z
              .array(
                z.object({
                  segment: z.object({ text: z.string().optional() }).optional(),
                  groundingChunkIndices: z.array(z.number()).optional(),
                }),
              )
              .optional(),
          })
          .optional(),
      }),
    )
    .optional(),
  usageMetadata: z
    .object({
      promptTokenCount: z.number().optional(),
      candidatesTokenCount: z.number().optional(),
      thoughtsTokenCount: z.number().optional(),
    })
    .optional(),
});
type Answer = z.infer<typeof answerShape>;

/** Thinking is billed as output, so it is counted as output. */
const usageOf = ({ usageMetadata: used }: Answer): AiUsage => ({
  inputTokens: used?.promptTokenCount ?? 0,
  outputTokens: (used?.candidatesTokenCount ?? 0) + (used?.thoughtsTokenCount ?? 0),
});

const textOf = (answer: Answer): string =>
  (answer.candidates?.[0]?.content?.parts ?? []).map((part) => part.text ?? '').join('');

const parseJson = (answer: Answer, model: string): unknown => {
  try {
    return JSON.parse(textOf(answer));
  } catch {
    const reason = answer.candidates?.[0]?.finishReason ?? 'no answer';
    throw new AiError('ai_bad_answer', `${model} did not return JSON (${reason})`);
  }
};

const claimsOf = (answer: Answer): { claims: GroundedClaim[]; titles: Record<string, string> } => {
  const grounding = answer.candidates?.[0]?.groundingMetadata;
  const pages = (grounding?.groundingChunks ?? []).map((chunk) => chunk.web);
  const claims = (grounding?.groundingSupports ?? []).flatMap((support) => {
    const text = support.segment?.text?.replace(/^[\s*•-]+/, '').trim() ?? '';
    const urls = (support.groundingChunkIndices ?? []).flatMap((index) => pages[index]?.uri ?? []);
    return text && urls.length > 0 ? [{ text, urls: [...new Set(urls)] }] : [];
  });
  const titles = Object.fromEntries(pages.flatMap((page) => (page ? [[page.uri, page.title ?? '']] : [])));
  return { claims, titles };
};

export interface GeminiOptions {
  readonly apiKey: string;
  /** Tried in order: a model that is gone or overloaded passes to the next. */
  readonly models: readonly string[];
  readonly fetch: FetchLike;
  readonly sleep?: (ms: number) => Promise<void>;
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** One model, tried again after an outage. Null when this model cannot answer and the next should be asked. */
const askModel = async (options: GeminiOptions, model: string, body: object): Promise<Answer | null> => {
  const sleep = options.sleep ?? wait;
  for (let attempt = 0; attempt < TRIES; attempt += 1) {
    if (attempt > 0) await sleep(2000 * 3 ** (attempt - 1));
    const response = await options
      .fetch(`${ENDPOINT}/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': options.apiKey },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      .catch(() => null);
    if (response?.ok) return answerShape.parse(await response.json());
    if (response && [401, 403].includes(response.status))
      throw new AiError('ai_key_refused', 'Gemini refused the API key');
    if (response && !RETRY.has(response.status)) return null;
  }
  return null;
};

const ask = async (options: GeminiOptions, body: object): Promise<{ answer: Answer; model: string }> => {
  for (const model of options.models) {
    const answer = await askModel(options, model, body);
    if (answer) return { answer, model };
  }
  throw new AiError('ai_unavailable', `No Gemini model answered (${options.models.join(', ')})`);
};

const promptBody = (prompt: string) => ({ contents: [{ role: 'user', parts: [{ text: prompt }] }] });

export const geminiClient = (options: GeminiOptions): AiClient => ({
  json: async ({ prompt, schema, temperature = 0.6 }) => {
    const { answer, model } = await ask(options, {
      ...promptBody(prompt),
      generationConfig: { temperature, responseMimeType: 'application/json', responseSchema: schema },
    });
    return { data: parseJson(answer, model), model, usage: usageOf(answer) };
  },
  research: async (prompt) => {
    const { answer, model } = await ask(options, {
      ...promptBody(prompt),
      generationConfig: { temperature: 0.2 },
      tools: [{ google_search: {} }],
    });
    return { ...claimsOf(answer), model, usage: usageOf(answer) };
  },
});
