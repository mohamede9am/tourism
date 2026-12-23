import { isValidSlug } from '@siyaha/seo-core';
import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';
import { figure } from './figures';

export const ARTICLE_SECTIONS = ['en', 'ar', 'de', 'ru', 'eg'] as const;
export type ArticleSectionCode = (typeof ARTICLE_SECTIONS)[number];
export const ARTICLE_KINDS = ['guide', 'history'] as const;
export const ARTICLE_STATUSES = ['draft', 'published', 'archived'] as const;
export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];

const ref = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lower-case letters, digits and hyphens')
  .max(80);
const line = z.string().trim().min(1).max(300);

/** A photo by where it lives: the library (`library:<id>`) or the photos that ship with the site (`site:<file>`). */
export const photoRef = z
  .string()
  .trim()
  .regex(/^(library|site):[^\s"<>]+$/)
  .max(240);

/**
 * Only the title and the slug are needed to save, because a draft is unfinished by nature. What publishing needs is
 * decided by `checkArticle`, not by this shape. Text is plain: links are written `[[tour:id|words]]`, never as HTML,
 * so nothing typed or generated here can carry a script into a page.
 */
const articleText = z.object({
  slug: z.string().trim().refine(isValidSlug, 'Use lower-case letters, digits and hyphens'),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(300).default(''),
  answer: z.string().trim().max(1200).default(''),
  focusKeyword: z.string().trim().max(120).default(''),
  sections: z
    .array(
      z.object({
        heading: line,
        paragraphs: z.array(z.string().trim().min(1).max(4000)).max(40).default([]),
        figures: z.array(figure).max(6).optional(),
      }),
    )
    .max(30)
    .default([]),
  sources: z
    .array(
      z.object({
        label: line,
        labelAr: line.optional(),
        url: z.string().trim().max(600).url(),
      }),
    )
    .max(60)
    .default([]),
  faq: z
    .array(z.object({ question: line, answer: z.string().trim().min(1).max(1500) }))
    .max(20)
    .default([]),
});
export type ArticleText = z.infer<typeof articleText>;

const fields = {
  ref,
  kind: z.enum(ARTICLE_KINDS),
  status: z.enum(ARTICLE_STATUSES).default('draft'),
  topicIds: z.array(ref).max(8).default([]),
  attractionIds: z.array(ref).max(30).default([]),
  /** The tour this article sells. A draft may still be without one; a published article may not. */
  primaryTourId: z.union([z.literal(''), ref]).default(''),
  author: z.string().trim().max(80).optional(),
  series: z.object({ id: ref, part: z.number().int().min(0).max(99) }).optional(),
  /** Its own pictures, the first one leading the page. With none, the page shows its places' photos. */
  photos: z.array(photoRef).max(12).default([]),
  /** When to read it again: a season, a price or an opening hour that changes. */
  reviewAt: z.union([z.literal(''), z.string().date()]).default(''),
  /** Set by the first publishing. Accepted here so the site's existing articles keep their own dates. */
  publishedAt: z.string().datetime().optional(),
  texts: z.record(z.enum(ARTICLE_SECTIONS), articleText),
};

const written = (texts: Record<string, unknown>): boolean => Object.keys(texts).length > 0;
const NEEDS_TEXT = { path: ['texts'], message: 'Write the article in at least one language' };

export const articleInput = z
  .object({
    ...fields,
    /** For bringing in an article that already exists: when its text last changed. New articles leave it out. */
    contentUpdatedAt: z.string().datetime().optional(),
  })
  .refine((article) => written(article.texts), NEEDS_TEXT);
export type ArticleCreate = z.infer<typeof articleInput>;
export type ArticleInput = Omit<ArticleCreate, 'contentUpdatedAt'>;

/** The reference never changes: the series, the photos and the links inside other articles point at it. */
export const articlePatch = z
  .object(fields)
  .omit({ ref: true })
  .partial()
  .refine((patch) => patch.texts === undefined || written(patch.texts), NEEDS_TEXT);
export type ArticlePatch = z.infer<typeof articlePatch>;

export interface Article extends ArticleInput {
  readonly id: string;
  readonly createdAt: string;
  /** Any save. */
  readonly updatedAt: string;
  /** The last change to what readers read. It is the date shown as "updated", so a status change never fakes one. */
  readonly contentUpdatedAt: string;
}

/** What storage keeps: the article without the two dates storage sets itself. */
export type ArticleRecord = ArticleInput & { readonly contentUpdatedAt: string };

export interface ArticleFilter {
  readonly status?: ArticleStatus | undefined;
  readonly kind?: (typeof ARTICLE_KINDS)[number] | undefined;
  readonly search?: string | undefined;
}

export class ArticleConflict extends Error {
  constructor(readonly field: 'ref' | 'slug') {
    super(`Another article already uses this ${field}`);
  }
}

export interface ArticlesRepository {
  /** @throws ArticleConflict */
  create(record: ArticleRecord): Promise<Article>;
  list(filter: ArticleFilter, page: PageQuery): Promise<Page<Article>>;
  /** Every article that is not archived, for checks that look across all of them. */
  live(): Promise<readonly Article[]>;
  findById(id: string): Promise<Article | null>;
  findByRef(ref: string): Promise<Article | null>;
  /** @throws ArticleConflict */
  update(id: string, record: ArticleRecord): Promise<Article | null>;
  remove(id: string): Promise<boolean>;
}

export const articleSlugKeys = (texts: ArticleInput['texts']): string[] =>
  Object.entries(texts).map(([section, text]) => `${section}:${text.slug}`);

/** The parts of a saved article a caller may write again. */
export const toRecord = (article: Article): ArticleRecord => {
  const { id: _id, createdAt: _created, updatedAt: _updated, ...record } = article;
  void [_id, _created, _updated];
  return record;
};

export type PublicArticle = Omit<ArticleRecord, 'status' | 'reviewAt'>;

/** What the site is built from. The review date and the status are the team's own notes and stay here. */
export const toPublicArticle = (article: Article): PublicArticle => {
  const { status: _status, reviewAt: _review, ...record } = toRecord(article);
  void [_status, _review];
  return record;
};
