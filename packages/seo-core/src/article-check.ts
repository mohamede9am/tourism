import { DESCRIPTION_RANGE, TITLE_RANGE, type IssueLevel } from './audit';

/**
 * What an article must have before it is published, and what would make it better. The dashboard's editor shows the
 * list while the article is written, and the API refuses to publish while an error is left: one function, so the two
 * can never disagree.
 */
export type ArticleIssueCode =
  | 'tour_missing'
  | 'topic_missing'
  | 'answer_missing'
  | 'answer_length'
  | 'description_missing'
  | 'description_length'
  | 'title_length'
  | 'sections_missing'
  | 'section_empty'
  | 'heading_repeated'
  | 'sources_missing'
  | 'source_not_link'
  | 'number_not_in_text'
  | 'keyword_missing'
  | 'keyword_not_in_title'
  | 'keyword_not_in_opening'
  | 'links_missing'
  | 'faq_missing'
  | 'figure_missing'
  | 'thin_text'
  | 'long_paragraph';

export interface ArticleIssue {
  readonly code: ArticleIssueCode;
  readonly level: IssueLevel;
  /** The language the issue is in; absent for what all languages share. */
  readonly section?: string;
  readonly value?: number | string;
}

export interface CheckedText {
  readonly title: string;
  readonly description: string;
  readonly answer: string;
  readonly focusKeyword?: string | undefined;
  readonly sections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly string[];
    readonly figures?: readonly unknown[] | undefined;
  }[];
  readonly sources: readonly { readonly url: string }[];
  readonly faq: readonly unknown[];
}

export interface CheckedArticle {
  readonly kind: 'guide' | 'history';
  readonly primaryTourId: string;
  readonly topicIds: readonly string[];
  readonly texts: Readonly<Record<string, CheckedText | undefined>>;
}

const ANSWER_WORDS = { min: 30, max: 80 } as const;
const MIN_WORDS = 350;
const MAX_PARAGRAPH_WORDS = 130;
const LINK = /\[\[[a-z]+:[a-z0-9-]+(?:\|([^\]]+))?\]\]/g;

/** Inline links reduced to their words, so counts read what the visitor reads. */
export const withoutLinks = (text: string): string =>
  text.replace(LINK, (_all, words: string | undefined) => words ?? '');

export const countWords = (text: string): number => withoutLinks(text).split(/\s+/).filter(Boolean).length;

/** Every reader-facing word of one language: the answer, the sections and nothing else. */
export const articleWords = (text: Pick<CheckedText, 'answer' | 'sections'>): number =>
  countWords([text.answer, ...text.sections.flatMap((part) => part.paragraphs)].join(' '));

/** Letters Arabic writers use interchangeably, folded so "الأهرامات" and "الاهرامات" are one word. */
export const foldText = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();

/** The keyword is there when the phrase is, or three quarters of its longer words are. */
export const containsKeyword = (text: string, keyword: string): boolean => {
  const target = foldText(keyword);
  const within = foldText(text);
  if (!target || within.includes(target)) return true;
  const words = target.split(' ').filter((word) => word.length > 2);
  return words.length > 0 && words.filter((word) => within.includes(word)).length / words.length >= 0.75;
};

const isLink = (url: string): boolean => /^https:\/\/[^\s/]+\.[^\s]+$/.test(url);
const found = (when: boolean, issue: ArticleIssue): ArticleIssue[] => (when ? [issue] : []);
type TextCheck = (text: CheckedText) => ArticleIssue[];

const outside = (value: number, range: { min: number; max: number }): boolean => value < range.min || value > range.max;

const snippetChecks: TextCheck = (text) => {
  const title = Array.from(text.title.trim()).length;
  const description = Array.from(text.description.trim()).length;
  const answer = countWords(text.answer);
  return [
    ...found(outside(title, TITLE_RANGE), { code: 'title_length', level: 'warning', value: title }),
    ...found(description === 0, { code: 'description_missing', level: 'error' }),
    ...found(description > 0 && outside(description, DESCRIPTION_RANGE), {
      code: 'description_length',
      level: 'warning',
      value: description,
    }),
    ...found(answer === 0, { code: 'answer_missing', level: 'error' }),
    ...found(answer > 0 && outside(answer, ANSWER_WORDS), { code: 'answer_length', level: 'warning', value: answer }),
  ];
};

const bodyChecks: TextCheck = (text) => {
  const empty = text.sections.find((part) => part.paragraphs.length === 0 && !part.figures?.length);
  const headings = text.sections.map((part) => foldText(part.heading));
  const repeated = headings.find((heading, index) => headings.indexOf(heading) !== index);
  const longest = Math.max(0, ...text.sections.flatMap((part) => part.paragraphs.map(countWords)));
  const words = articleWords(text);
  return [
    ...found(text.sections.length === 0, { code: 'sections_missing', level: 'error' }),
    ...found(empty !== undefined, { code: 'section_empty', level: 'error', value: empty?.heading ?? '' }),
    ...found(repeated !== undefined, { code: 'heading_repeated', level: 'error', value: repeated ?? '' }),
    ...found(words < MIN_WORDS, { code: 'thin_text', level: 'warning', value: words }),
    ...found(longest > MAX_PARAGRAPH_WORDS, { code: 'long_paragraph', level: 'warning', value: longest }),
  ];
};

const trustChecks: TextCheck = (text) => {
  const broken = text.sources.find((source) => !isLink(source.url));
  return [
    ...found(text.sources.length === 0, { code: 'sources_missing', level: 'error' }),
    ...found(broken !== undefined, { code: 'source_not_link', level: 'error', value: broken?.url ?? '' }),
    ...found(text.faq.length === 0, { code: 'faq_missing', level: 'warning' }),
    ...found(!text.sections.some((part) => part.figures?.length), { code: 'figure_missing', level: 'warning' }),
    ...found(!text.sections.some((part) => part.paragraphs.some((line) => line.includes('[['))), {
      code: 'links_missing',
      level: 'warning',
    }),
  ];
};

const keywordChecks: TextCheck = (text) => {
  const keyword = text.focusKeyword?.trim() ?? '';
  if (!keyword) return [{ code: 'keyword_missing', level: 'warning' }];
  const opening = `${text.answer} ${text.sections[0]?.paragraphs[0] ?? ''}`;
  return [
    ...found(!containsKeyword(text.title, keyword), { code: 'keyword_not_in_title', level: 'warning', value: keyword }),
    ...found(!containsKeyword(opening, keyword), { code: 'keyword_not_in_opening', level: 'warning', value: keyword }),
  ];
};

const DIGITS = /\d+(?:[.,]\d+)*/g;
const western = (text: string): string =>
  text.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660)).replace(/(\d)[,٬](?=\d{3})/g, '$1');

/**
 * Numbers a figure shows that no paragraph mentions. A figure retells the text, so a number only the figure has is
 * one nobody checked against the sources; a person looks at it before publishing.
 */
export const figureNumbersNotInText = (text: Pick<CheckedText, 'answer' | 'sections'>): string[] => {
  const prose = new Set(
    western([text.answer, ...text.sections.flatMap((part) => part.paragraphs)].join(' ')).match(DIGITS) ?? [],
  );
  const drawn = western(JSON.stringify(text.sections.flatMap((part) => part.figures ?? []))).match(DIGITS) ?? [];
  return [...new Set(drawn)].filter((number) => Number(number) > 12 && !prose.has(number));
};

const numberChecks: TextCheck = (text) => {
  const numbers = figureNumbersNotInText(text);
  return found(numbers.length > 0, {
    code: 'number_not_in_text',
    level: 'warning',
    value: numbers.slice(0, 5).join(', '),
  });
};

const TEXT_CHECKS: readonly TextCheck[] = [snippetChecks, bodyChecks, trustChecks, keywordChecks, numberChecks];

export const checkArticle = (article: CheckedArticle): ArticleIssue[] => [
  ...found(!article.primaryTourId, { code: 'tour_missing', level: 'error' }),
  ...found(article.topicIds.length === 0, { code: 'topic_missing', level: 'warning' }),
  ...Object.entries(article.texts).flatMap(([section, text]) =>
    text ? TEXT_CHECKS.flatMap((check) => check(text)).map((issue) => ({ ...issue, section })) : [],
  ),
];

export const blocksArticle = (issues: readonly ArticleIssue[]): boolean =>
  issues.some((issue) => issue.level === 'error');
