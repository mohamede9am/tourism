import { isSectionCode } from '@siyaha/seo-core';
import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

export const REDIRECT_REASONS = ['slug_change', 'manual'] as const;
export type RedirectReason = (typeof REDIRECT_REASONS)[number];

const decode = (path: string): string => {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
};

/** One spelling per address: decoded, no query, no trailing slash. The site compares addresses in this form. */
export const normalisePath = (value: string): string => {
  const path = decode(value.trim()).split(/[?#]/)[0] ?? '';
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
};

/** A path of this site and nothing else: `//other.com` and full addresses would send visitors away. */
const sitePath = z
  .string()
  .trim()
  .max(400)
  .transform(normalisePath)
  .refine((path) => /^\/(?!\/)[^\s\\]+$/.test(path), 'Use a path on this site, like /en/history/old-name');

export const redirectInput = z
  .object({
    from: sitePath.refine((path) => isSectionCode(path.split('/')[1]), 'Start with a language, like /en/ or /ar/'),
    to: sitePath,
  })
  .refine(({ from, to }) => from !== to, { path: ['to'], message: 'A page cannot lead to itself' });
export type RedirectInput = z.infer<typeof redirectInput>;

export interface Redirect extends RedirectInput {
  readonly id: string;
  readonly reason: RedirectReason;
  readonly createdAt: string;
}

export interface RedirectsRepository {
  list(search: string | undefined, page: PageQuery): Promise<Page<Redirect>>;
  all(): Promise<readonly Redirect[]>;
  findByFrom(from: string): Promise<Redirect | null>;
  /** One redirect per old address: saving the same `from` again replaces where it leads. */
  put(input: RedirectInput, reason: RedirectReason): Promise<Redirect>;
  /** Everything that led to `from` now leads to `to`, so no visitor is sent through two hops. */
  repoint(from: string, to: string): Promise<void>;
  removeByFrom(from: string): Promise<void>;
  remove(id: string): Promise<boolean>;
}
