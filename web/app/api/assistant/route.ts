import { after, NextResponse } from 'next/server';
import { isSectionCode, type SectionCode } from '@siyaha/seo-core';
import { z } from 'zod';
import { answerQuestion } from '@/lib/assistant/answer';
import { createDailyBudget, createLimiter } from '@/lib/assistant/limits';
import { readModelConfig, withoutContacts } from '@/lib/assistant/model';
import { enabledSections } from '@/lib/site';

/**
 * The visitor's assistant. It runs on the web server because that is where the site's pages are: the question is
 * matched against them here, and only the matching passages go to the language model, when one is connected.
 */
const MAX_BYTES = 6000;
const DEFAULT_DAILY_MODEL_ANSWERS = 400;

const body = z.object({
  section: z.string().refine(isSectionCode),
  question: z.string().trim().min(2).max(400),
  path: z.string().max(300).optional(),
  history: z
    .array(z.object({ role: z.enum(['user', 'assistant']), text: z.string().max(1200) }))
    .max(6)
    .default([]),
});

const perVisitor = createLimiter({ max: 15, windowMs: 5 * 60 * 1000 });
const dailyLimit = Number(process.env.ASSISTANT_DAILY_LIMIT) || DEFAULT_DAILY_MODEL_ANSWERS;
const modelBudget = createDailyBudget(dailyLimit);

/**
 * Tells the team's dashboard what was asked and whether the site could answer, with contact details removed. It runs
 * after the visitor has the answer, and a failure here is nobody's problem but ours.
 */
const report = async (entry: Record<string, unknown>): Promise<void> => {
  const api = process.env.API_INTERNAL_URL;
  if (!api) return;
  await fetch(`${api}/api/public/questions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
    signal: AbortSignal.timeout(5000),
  }).catch(() => undefined);
};

const refuse = (code: string, status: number): Response => NextResponse.json({ error: { code } }, { status });

const readJson = (raw: string): unknown => {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
};

type Asked = z.infer<typeof body> & { section: SectionCode };

/** The question as it may be answered, or the refusal to send back. */
const readQuestion = async (request: Request): Promise<Asked | Response> => {
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!perVisitor(visitor)) return refuse('too_many_requests', 429);
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return refuse('invalid_input', 413);
  const parsed = body.safeParse(readJson(raw));
  if (!parsed.success) return refuse('invalid_input', 400);
  const { section } = parsed.data;
  if (!isSectionCode(section) || !enabledSections().includes(section)) return refuse('invalid_input', 400);
  return { ...parsed.data, section };
};

export async function POST(request: Request): Promise<Response> {
  const asked = await readQuestion(request);
  if (asked instanceof Response) return asked;
  // The day's allowance is spent only when the model is really asked: a question no page speaks to costs nothing.
  const reply = await answerQuestion(asked, { model: readModelConfig(process.env), allowModel: modelBudget.take });
  const entry = { section: asked.section, question: withoutContacts(asked.question), topPath: reply.links[0]?.path };
  after(() => report({ ...entry, answered: !reply.handoff, mode: reply.mode }));
  return NextResponse.json(reply, { headers: { 'Cache-Control': 'no-store' } });
}
