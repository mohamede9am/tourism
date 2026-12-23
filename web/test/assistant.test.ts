import { describe, expect, it } from 'vitest';
import { answerQuestion } from '../lib/assistant/answer';
import { searchReply, strongHits } from '../lib/assistant/compose';
import { createDailyBudget, createLimiter } from '../lib/assistant/limits';
import { askModel, modelRequest, readModelConfig, withoutContacts } from '../lib/assistant/model';
import { passagesOf, type Passage } from '../lib/assistant/passages';
import { retrieve } from '../lib/assistant/retrieve';
import { tokens } from '../lib/assistant/words';

const WORDS = { found: 'found', nothing: 'nothing' };

const PAGES: Passage[] = [
  {
    title: 'Giza tour',
    path: '/en/tours/giza',
    heading: 'Giza tour',
    text: 'A day at the pyramids. Price on request.',
    isTour: true,
  },
  { title: 'Giza tour', path: '/en/tours/giza', heading: 'Included', text: 'Included: guide; car; water.' },
  { title: 'Saqqara tour', path: '/en/tours/saqqara', heading: 'Included', text: 'Included: guide; car; lunch.' },
  {
    title: 'Questions',
    path: '/en/faq',
    heading: 'How do I pay?',
    text: 'By card on the payment page.',
    isAnswer: true,
  },
  {
    title: 'The Citadel',
    path: '/en/history/citadel',
    heading: 'Who built the Citadel?',
    text: 'Salah al-Din began it in 1176.',
    isAnswer: true,
  },
  { title: 'جولة الجيزة', path: '/ar/tours/جولة-الجيزة', heading: 'يشمل', text: 'يشمل: مرشد خاص; سيارة.' },
];

describe('assistant words', () => {
  it('drops the words that carry no meaning, in English, written Arabic and the dialects', () => {
    expect(tokens('How many days do I need in Cairo?')).toEqual(['day', 'cairo']);
    expect(tokens('ايه احسن جولة عندكم')).toEqual(['جول']);
    expect(tokens('وش ابي في القاهرة')).toEqual(['قاهر']);
  });

  it('brings the forms of a word together', () => {
    expect(tokens('opening opens opened')).toEqual(['open', 'open', 'open']);
    expect(tokens('include includes included')).toEqual(['includ', 'includ', 'includ']);
    expect(tokens('الجولات جولة للجولة')).toEqual(['جول', 'جول', 'جول']);
    expect(tokens('المصرية المصري')).toEqual(['مصر', 'مصر']);
  });

  it('reads different words for one thing as that thing', () => {
    expect(tokens('cost fee prices')).toEqual(['pric', 'pric', 'pric']);
    expect(tokens('بكام الأسعار السعر')).toEqual(['سعر', 'سعر', 'سعر']);
    expect(tokens('How much is it?')).toEqual(['pric']);
    expect(tokens('how much time at the museum')).toEqual(['time', 'museum']);
    expect(tokens('الأهرامات هرم')).toEqual(['هرم', 'هرم']);
    expect(tokens('تشمل يشمل مشمول')).toEqual(['شمل', 'شمل', 'شمل']);
  });
});

describe('assistant retrieval', () => {
  it('finds the passage that answers, and nothing when no page speaks to the question', () => {
    expect(retrieve(PAGES, { question: 'how can I pay?' })[0]?.passage.heading).toBe('How do I pay?');
    expect(retrieve(PAGES, { question: 'who built the citadel' })[0]?.passage.path).toBe('/en/history/citadel');
    expect(retrieve(PAGES, { question: 'flights to Paris' })).toEqual([]);
    expect(retrieve(PAGES, { question: 'what is the of' })).toEqual([]);
  });

  it('reads a question asked on a page as being about that page', () => {
    const asked = { question: 'what is included?' };
    expect(retrieve(PAGES, { ...asked, path: '/en/tours/saqqara' })[0]?.passage.path).toBe('/en/tours/saqqara');
    expect(retrieve(PAGES, { ...asked, path: '/en/tours/giza' })[0]?.passage.path).toBe('/en/tours/giza');
  });

  it('matches an Arabic page whether its path arrives encoded or not', () => {
    const encoded = encodeURI('/ar/tours/جولة-الجيزة');
    const [on] = retrieve(PAGES, { question: 'ماذا تشمل', path: encoded });
    const [off] = retrieve(PAGES, { question: 'ماذا تشمل' });
    expect(on?.passage.path).toBe('/ar/tours/جولة-الجيزة');
    expect(on!.score).toBeGreaterThan(off!.score);
  });

  it('leads with the tour itself when a price or a booking is asked for', () => {
    expect(retrieve(PAGES, { question: 'giza tour price' })[0]?.passage.isTour).toBe(true);
  });
});

describe('assistant answers in the site’s own words', () => {
  it('quotes the passage under its heading, with the page’s title when the heading is only a part of it', () => {
    const reply = searchReply(retrieve(PAGES, { question: 'what does the saqqara tour include' }), WORDS);
    expect(reply).toMatchObject({ answer: 'found', mode: 'search', handoff: false });
    expect(reply.quotes[0]).toMatchObject({ title: 'Saqqara tour', heading: 'Included', path: '/en/tours/saqqara' });
    expect(reply.links[0]).toEqual({ title: 'Saqqara tour', path: '/en/tours/saqqara' });
  });

  it('hands over to a person when the pages only share a passing word with the question', () => {
    const hits = retrieve(PAGES, { question: 'is the citadel safe at night for children' });
    expect(hits.length).toBeGreaterThan(0);
    expect(strongHits(hits)).toEqual([]);
    expect(searchReply(hits, WORDS)).toEqual({
      answer: 'nothing',
      quotes: [],
      links: [],
      mode: 'search',
      handoff: true,
    });
  });

  it('answers real questions from the real pages, in both languages', async () => {
    const ask = (section: 'en' | 'ar', question: string) =>
      answerQuestion({ section, question, history: [] }, { model: null });
    expect((await ask('en', 'How do I pay?')).quotes[0]?.heading).toBe('How do I pay?');
    expect((await ask('ar', 'ازاي ادفع')).quotes[0]?.heading).toBe('كيف أدفع؟');
    expect((await ask('en', 'How many days do I need in Cairo?')).links[0]?.path).toBe(
      '/en/guide/how-many-days-in-cairo',
    );
    expect((await ask('en', 'do you sell flights to Paris')).handoff).toBe(true);
    expect((await ask('ar', 'هل تبيعون تذاكر طيران إلى باريس')).handoff).toBe(true);
  });

  it('answers from the place pages and the travel guide: hours, tickets, the weather', async () => {
    const ask = (section: 'en' | 'ar', question: string) =>
      answerQuestion({ section, question, history: [] }, { model: null });
    expect((await ask('en', 'are the pyramids open every day')).quotes[0]?.path).toBe('/en/attractions/giza-pyramids');
    expect((await ask('en', 'where are the royal mummies')).quotes[0]?.path).toBe(
      '/en/attractions/national-museum-of-egyptian-civilization',
    );
    expect((await ask('ar', 'هل يمكن دخول الهرم من الداخل')).quotes[0]?.path).toBe('/ar/attractions/أهرامات-الجيزة');
    expect((await ask('ar', 'ما حالة الطقس في يوليو')).quotes[0]?.path).toBe('/ar/guide/أفضل-وقت-لزيارة-القاهرة');
  });

  it('reads a short question as a follow-up to the one before it, and a full one on its own', async () => {
    const history = [{ role: 'user' as const, text: 'Tell me about the Saqqara, Memphis and Dahshur tour' }];
    const follow = await answerQuestion({ section: 'en', question: 'What is included?', history }, { model: null });
    expect(follow.links[0]?.path).toBe('/en/tours/saqqara-memphis-dahshur-private-tour');
    const fresh = await answerQuestion(
      { section: 'en', question: 'How do I pay for a tour?', history },
      { model: null },
    );
    expect(fresh.quotes[0]?.heading).toBe('How do I pay?');
  });

  it('never says a number that the quoted page does not say', async () => {
    const reply = await answerQuestion(
      { section: 'en', question: 'Grand Egyptian Museum opening hours', history: [] },
      { model: null },
    );
    const source = passagesOf('en')
      .filter((passage) => reply.quotes.some((quote) => quote.path === passage.path))
      .map((passage) => passage.text)
      .join(' ');
    const numbers = reply.quotes.flatMap((quote) => quote.text.match(/\d[\d:,.]*/g) ?? []);
    expect(numbers.length).toBeGreaterThan(0);
    for (const number of numbers) expect(source).toContain(number);
  });
});

describe('assistant with a language model', () => {
  const config = { apiKey: 'test-key', model: 'test-model' };
  const hits = retrieve(PAGES, { question: 'how can I pay?' });

  it('is off without a key, and takes its model from the settings', () => {
    expect(readModelConfig({})).toBeNull();
    expect(readModelConfig({ ANTHROPIC_API_KEY: '  ' })).toBeNull();
    expect(readModelConfig({ ANTHROPIC_API_KEY: 'k' })).toEqual({ apiKey: 'k', model: 'claude-haiku-5-5' });
    expect(readModelConfig({ ANTHROPIC_API_KEY: 'k', ASSISTANT_MODEL: 'other' })?.model).toBe('other');
  });

  it('removes emails and phone numbers before a question leaves the site', () => {
    expect(withoutContacts('I am sara@example.com, call +20 100 123 4567 please')).toBe(
      'I am [removed] call [removed] please',
    );
    expect(withoutContacts('We are 4 adults on 12 March')).toBe('We are 4 adults on 12 March');
  });

  it('sends the rules, the matching passages and the cleaned question, and nothing else', () => {
    const request = modelRequest(config, [{ role: 'user', text: 'pay? my number is 01001234567' }], hits);
    expect(request.model).toBe('test-model');
    expect(request.system).toContain('ONLY the site notes');
    expect(request.system).toContain('By card on the payment page.');
    expect(request.messages).toEqual([{ role: 'user', content: 'pay? my number is [removed]' }]);
  });

  it('uses the model’s words when it answers, with the pages it was given', async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    const fetch = async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      return Response.json({ content: [{ type: 'text', text: 'You pay by card.' }] });
    };
    const reply = await answerQuestion(
      { section: 'en', question: 'How do I pay?', history: [] },
      { model: config, fetch },
    );
    expect(reply).toMatchObject({ answer: 'You pay by card.', mode: 'model', quotes: [], handoff: false });
    expect(reply.links[0]?.path).toBe('/en/faq');
    expect(calls[0]?.url).toBe('https://api.anthropic.com/v1/messages');
    expect(new Headers(calls[0]?.init.headers).get('x-api-key')).toBe('test-key');
  });

  it('does not ask the model when no page speaks to the question', async () => {
    let asked = 0;
    const fetch = async () => {
      asked += 1;
      return Response.json({});
    };
    const reply = await answerQuestion(
      { section: 'en', question: 'flights to Paris?', history: [] },
      { model: config, fetch },
    );
    expect(reply.handoff).toBe(true);
    expect(asked).toBe(0);
  });

  it('answers in the site’s own words once the day’s allowance of model answers is used up', async () => {
    const fetch = async () => Response.json({ content: [{ type: 'text', text: 'x' }] });
    const asked = { section: 'en' as const, question: 'How do I pay?', history: [] };
    expect((await answerQuestion(asked, { model: config, fetch, allowModel: () => false })).mode).toBe('search');
    expect((await answerQuestion(asked, { model: config, fetch, allowModel: () => true })).mode).toBe('model');
  });

  it('falls back to the site’s own words when the model fails or says nothing', async () => {
    const down = async () => new Response('no', { status: 500 });
    const broken = async (): Promise<Response> => {
      throw new Error('network');
    };
    const empty = async () => Response.json({ content: [] });
    for (const fetch of [down, broken, empty]) {
      expect(await askModel(config, { turns: [{ role: 'user', text: 'pay?' }], hits }, fetch)).toBeNull();
    }
    const reply = await answerQuestion(
      { section: 'en', question: 'How do I pay?', history: [] },
      { model: config, fetch: down },
    );
    expect(reply.mode).toBe('search');
    expect(reply.quotes[0]?.heading).toBe('How do I pay?');
  });
});

describe('assistant limits', () => {
  it('lets one address ask so many times in a window, then makes it wait', () => {
    const allow = createLimiter({ max: 2, windowMs: 1000 });
    expect([allow('a', 0), allow('a', 1), allow('a', 2), allow('b', 2)]).toEqual([true, true, false, true]);
    expect(allow('a', 1001)).toBe(true);
  });

  it('caps the model answers of a day and starts again the next day', () => {
    const budget = createDailyBudget(2);
    const day = 24 * 60 * 60 * 1000;
    expect([budget.take(day), budget.take(day + 1), budget.take(day + 2)]).toEqual([true, true, false]);
    expect(budget.take(2 * day)).toBe(true);
  });
});
