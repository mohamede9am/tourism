/** What the writer needs from a language model. Another provider is another file with this shape. */
export interface AiUsage {
  readonly inputTokens: number;
  readonly outputTokens: number;
}

export interface JsonAnswer {
  readonly data: unknown;
  readonly model: string;
  readonly usage: AiUsage;
}

/** A sentence the model wrote together with the web pages the search found it on. */
export interface GroundedClaim {
  readonly text: string;
  readonly urls: readonly string[];
}

export interface ResearchAnswer {
  readonly claims: readonly GroundedClaim[];
  readonly titles: Readonly<Record<string, string>>;
  readonly model: string;
  readonly usage: AiUsage;
}

export interface AiClient {
  json(input: { prompt: string; schema: object; temperature?: number }): Promise<JsonAnswer>;
  /** Searches the web and answers only with what it found, each sentence tied to its pages. */
  research(prompt: string): Promise<ResearchAnswer>;
}

export type AiErrorCode = 'ai_key_refused' | 'ai_unavailable' | 'ai_bad_answer';

/** The code is for the dashboard to word; the message is for the server's log and never holds a key or an answer. */
export class AiError extends Error {
  constructor(
    readonly code: AiErrorCode,
    message: string,
  ) {
    super(message);
  }
}
