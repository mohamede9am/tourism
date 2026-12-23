import { z } from 'zod';
import { AiError, type AiClient } from './ai.types';

/** What each step asks the model for, twice: in Gemini's schema words, and as the check its answer must pass. */
const S = { type: 'STRING' } as const;
const N = { type: 'INTEGER' } as const;
const listOf = (items: object) => ({ type: 'ARRAY', items });
const object = (properties: Record<string, object>, optional: readonly string[] = []) => ({
  type: 'OBJECT',
  properties,
  required: Object.keys(properties).filter((key) => !optional.includes(key)),
});

const words = z.string().trim();
const ids = z.array(z.number().int()).catch([]);

export const outline = {
  schema: object({
    title: S,
    description: S,
    slug: S,
    answer: S,
    sections: listOf(object({ heading: S, points: listOf(S), factIds: listOf(N) })),
    faqQuestions: listOf(S),
  }),
  check: z.object({
    title: words.min(1),
    description: words.min(1),
    slug: words,
    answer: words.min(1),
    sections: z
      .array(z.object({ heading: words.min(1), points: z.array(words), factIds: ids }))
      .min(3)
      .max(10),
    faqQuestions: z.array(words.min(1)).max(8),
  }),
};
export type Outline = z.infer<typeof outline.check>;

export const paragraphs = {
  schema: object({ paragraphs: listOf(S), factIds: listOf(N) }),
  check: z.object({ paragraphs: z.array(words.min(1)).min(1).max(10), factIds: ids }),
};

export const faq = {
  schema: object({ faq: listOf(object({ question: S, answer: S })) }),
  check: z.object({ faq: z.array(z.object({ question: words.min(1), answer: words.min(1) })).max(8) }),
};

/** The figures the model may draw. Maps, weeks and months need measured data, so people make those. */
export const drawing = {
  schema: object(
    {
      kind: { type: 'STRING', enum: ['timeline', 'steps', 'stats', 'none'] },
      title: S,
      items: listOf(object({ first: S, second: S, note: S }, ['note'])),
    },
    ['title', 'items'],
  ),
  check: z.object({
    kind: z.enum(['timeline', 'steps', 'stats', 'none']),
    title: words.default(''),
    items: z.array(z.object({ first: words.min(1), second: words.min(1), note: words.optional() })).default([]),
  }),
};

export const lines = {
  schema: object({ lines: listOf(S) }),
  check: z.object({ lines: z.array(z.string()) }),
};

export const snippets = {
  schema: object({ options: listOf(object({ title: S, description: S })) }),
  check: z.object({
    options: z
      .array(z.object({ title: words.min(1), description: words.min(1) }))
      .min(1)
      .max(5),
  }),
};

interface Shape<T extends z.ZodTypeAny> {
  readonly schema: object;
  readonly check: T;
}

/** Asks once, and once more when the answer does not have the agreed shape. */
export const askFor = async <T extends z.ZodTypeAny>(
  ai: AiClient,
  shape: Shape<T>,
  prompt: string,
): Promise<z.infer<T>> => {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { data } = await ai.json({ prompt, schema: shape.schema });
    const parsed = shape.check.safeParse(data);
    if (parsed.success) return parsed.data as z.infer<T>;
  }
  throw new AiError('ai_bad_answer', 'The model did not answer in the agreed shape twice');
};
