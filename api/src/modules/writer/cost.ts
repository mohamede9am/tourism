import type { AiClient, AiUsage } from './ai.types';

/**
 * US cents per million tokens, from Hena's price list (published Gemini rates, November 2026). A search the model
 * makes can be billed on top; the provider's own bill is the exact figure, this one keeps the budget honest.
 */
const PRICES: Readonly<Record<string, { input: number; output: number }>> = {
  'gemini-3.8-flash': { input: 75, output: 375 },
  'gemini-3.5-flash-lite': { input: 30, output: 250 },
  'gemini-3.1-pro-preview': { input: 200, output: 1200 },
};
/** A model we have no price for counts as the dearest one, so the budget can only err on the safe side. */
const DEAREST = { input: 200, output: 1200 } as const;

/** Millionths of a dollar, as a whole number. */
export const costMicros = (model: string, usage: AiUsage): number => {
  const price = PRICES[model] ?? DEAREST;
  return Math.ceil((usage.inputTokens * price.input + usage.outputTokens * price.output) / 100);
};

/** Counts what every call of one job costs, failed jobs included. */
export const metered = (ai: AiClient): { ai: AiClient; spent: () => number } => {
  let micros = 0;
  const count = <T extends { model: string; usage: AiUsage }>(answer: T): T => {
    micros += costMicros(answer.model, answer.usage);
    return answer;
  };
  return {
    ai: {
      json: async (input) => count(await ai.json(input)),
      research: async (prompt) => count(await ai.research(prompt)),
    },
    spent: () => micros,
  };
};
