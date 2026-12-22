import { z } from 'zod';

/** Every list endpoint is paginated (architecture rule 4). */
export const pageQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});

export type PageQuery = z.infer<typeof pageQuery>;

export interface Page<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly limit: number;
  readonly total: number;
}

/** Pagination for the in-memory repositories used in tests and local runs without a database. */
export const paginate = <T>(all: readonly T[], { page, limit }: PageQuery): Page<T> => ({
  items: all.slice((page - 1) * limit, page * limit),
  page,
  limit,
  total: all.length,
});
