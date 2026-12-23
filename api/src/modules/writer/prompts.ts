import type { Dossier, Fact } from './facts';
import type { Outline } from './shapes';

export const LANGUAGES: Readonly<Record<string, string>> = {
  en: 'British English, clear and warm, easy for readers whose first language is not English',
  ar: 'Modern Standard Arabic, simple and warm, easy for readers across the Arab world',
  de: 'German, addressing the reader as "Sie"',
  ru: 'Russian, addressing the reader politely',
};

export interface Brief {
  readonly section: string;
  readonly kind: 'guide' | 'history';
  readonly subject: string;
  readonly focusKeyword: string;
  /** What the editor wants covered, in their own words. */
  readonly angle: string;
  readonly links: readonly { code: string; title: string }[];
}

const join = (parts: readonly (string | false)[]): string => parts.filter(Boolean).join('\n\n');

const role = (brief: Pick<Brief, 'section' | 'kind'>): string =>
  [
    'You are a senior writer for a travel brand that teaches history. You write like a guide who loves the place and has told this story many times: concrete, human, exact.',
    `Write in ${LANGUAGES[brief.section] ?? brief.section}.`,
    brief.kind === 'history'
      ? 'This is a history article: tell what happened in order, why it mattered and what a visitor can still see.'
      : 'This is a travel guide: help the reader decide and plan, step by step.',
  ].join(' ');

const HONESTY = [
  'Rules on facts, with no exception:',
  '- Say only what the numbered facts below give. A name, date, number, price, opening hour or quotation that is not in them does not go in.',
  '- When the facts disagree, say that accounts differ. When they are silent, leave the point out.',
  '- Never quote scripture or a saying of the Prophet unless its exact words are in the facts. Write of every faith with respect.',
  '- Never write that something was "checked", "verified" or "updated".',
].join('\n');

const STYLE = [
  'Style:',
  '- Plain text only: no HTML, no Markdown, no bullet characters.',
  '- Each paragraph has 2 to 4 sentences and starts with its point.',
  '- No filler ("In today’s world"), no "in conclusion", no superlatives the facts do not prove, no exclamation marks.',
].join('\n');

const factLines = (facts: readonly Fact[]): string => facts.map((fact) => `${fact.id}. ${fact.text}`).join('\n');

export const researchPrompt = (brief: Brief): string =>
  join([
    `Research this subject on the web for ${brief.kind === 'history' ? 'a history article' : 'a travel guide'}: ${brief.subject}`,
    brief.angle && `The editor wants it to cover: ${brief.angle}`,
    'List 25 to 40 separate facts, one short sentence per line, each complete on its own: names, dates, measurements, who did what and why, what survives today, and what a visitor sees.',
    'Prefer museums, universities, UNESCO, official ministries, encyclopedias and serious history publications. Where sources disagree, give each version as its own line and say that it is one version.',
    'Write the facts in English. Do not add an introduction or a conclusion.',
  ]);

export const outlinePrompt = (brief: Brief, dossier: Dossier): string =>
  join([
    role(brief),
    `Plan an article. Subject: ${brief.subject}`,
    brief.focusKeyword && `People find it by searching for: ${brief.focusKeyword}`,
    brief.angle && `The editor wants it to cover: ${brief.angle}`,
    HONESTY,
    [
      'Return:',
      '- title: 40 to 60 characters, with the search phrase in it, saying exactly what the page answers.',
      '- description: 120 to 155 characters for the search result.',
      '- slug: 3 to 6 words, lower case, joined with hyphens.',
      '- answer: the direct answer to the main question in 40 to 60 words. It must make sense when quoted alone.',
      '- sections: 5 to 8. For each: the heading as people would ask it, 2 to 5 points it makes, and factIds, the numbers of the facts it uses. Two sections never make the same point.',
      '- faqQuestions: 3 to 5 questions the sections do not answer and the facts can.',
    ].join('\n'),
    `Facts:\n${factLines(dossier.facts)}`,
  ]);

const plan = (outline: Outline, current: number): string =>
  outline.sections
    .map((part, index) => `${index + 1}. ${part.heading}${index === current ? '  <- write this one' : ''}`)
    .join('\n');

const linkRules = (links: Brief['links']): string | false =>
  links.length > 0 &&
  `Where a sentence naturally names one of these pages, link it by writing its code around the words, like [[tour:old-city|the old city]]. At most two links in the section, never the same twice:\n${links
    .map((link) => `- ${link.code}: ${link.title}`)
    .join('\n')}`;

export interface SectionTask {
  readonly brief: Brief;
  readonly outline: Outline;
  readonly index: number;
  readonly facts: readonly Fact[];
  /** What was wrong with the last version, when this is a second try. */
  readonly problem?: string;
}

export const sectionPrompt = ({ brief, outline, index, facts, problem }: SectionTask): string => {
  const part = outline.sections[index];
  return join([
    role(brief),
    `The article is "${outline.title}". Its sections:\n${plan(outline, index)}`,
    `Write section ${index + 1}, "${part?.heading ?? ''}". It makes these points: ${part?.points.join('; ') ?? ''}`,
    HONESTY,
    STYLE,
    index === 0
      ? 'Open with a moment the reader can see, taken from the facts, then the point.'
      : 'Do not introduce the subject again: the reader has read the sections before.',
    linkRules(brief.links),
    problem ? `The last version was refused: ${problem} Write it again without that.` : false,
    'Return paragraphs (2 to 5 of them) and factIds, the numbers of the facts you used.',
    `Facts:\n${factLines(facts)}`,
  ]);
};

export const faqPrompt = (brief: Brief, outline: Outline, dossier: Dossier): string =>
  join([
    role(brief),
    `Answer these questions at the end of the article "${outline.title}", each in 2 to 3 sentences of plain text. Leave out a question the facts cannot answer:\n${outline.faqQuestions
      .map((question) => `- ${question}`)
      .join('\n')}`,
    HONESTY,
    `Facts:\n${factLines(dossier.facts)}`,
  ]);

export const drawingPrompt = (brief: Brief, outline: Outline, dossier: Dossier): string =>
  join([
    role(brief),
    `Choose one figure that makes the article "${outline.title}" clearer, or "none" when nothing would.`,
    [
      '- timeline: 4 to 8 events in order. first = what happened, second = the year or period, note = one short line.',
      '- steps: 3 to 7 stages. first = the stage, second = what happens in it.',
      '- stats: 3 to 5 figures worth remembering. first = the number with its unit, second = what it measures.',
    ].join('\n'),
    'Every number must be in the facts, written the same way.',
    HONESTY,
    `Facts:\n${factLines(dossier.facts)}`,
  ]);

export const translatePrompt = (from: string, to: string, texts: readonly string[]): string =>
  join([
    `You are a senior translator and editor of travel and history writing. Translate each line from ${from} into ${
      LANGUAGES[to] ?? to
    }.`,
    'Write what a native writer would, not a word-for-word copy. Keep every name, date and number exactly as it is, in Western digits. Keep codes like [[tour:old-city|words]] in place: translate the words after the bar, never the code.',
    `Return lines: exactly ${texts.length} of them, in the same order.`,
    JSON.stringify(texts),
  ]);

export const snippetPrompt = (brief: Pick<Brief, 'section' | 'kind' | 'focusKeyword'>, article: string): string =>
  join([
    role(brief),
    `Suggest three different titles (40 to 60 characters) and descriptions (120 to 155 characters) for this page in search results.${
      brief.focusKeyword ? ` Use the phrase "${brief.focusKeyword}" naturally.` : ''
    } Promise only what the text delivers.`,
    article,
  ]);
