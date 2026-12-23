import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  ArticleConflict,
  articleSlugKeys,
  type Article,
  type ArticleFilter,
  type ArticleRecord,
  type ArticlesRepository,
} from './article.types';

const matches = (article: Article, filter: ArticleFilter): boolean => {
  const words = `${article.ref} ${Object.values(article.texts)
    .map((text) => `${text.title} ${text.focusKeyword}`)
    .join(' ')}`.toLowerCase();
  return (
    (!filter.status || article.status === filter.status) &&
    (!filter.kind || article.kind === filter.kind) &&
    (!filter.search || words.includes(filter.search.toLowerCase()))
  );
};

export class MemoryArticlesRepository implements ArticlesRepository {
  private readonly articles = new Map<string, Article>();

  /** The same two rules the Mongo unique indexes enforce. */
  private assertFree(candidate: ArticleRecord, selfId?: string): void {
    const taken = new Set(articleSlugKeys(candidate.texts));
    for (const other of this.articles.values()) {
      if (other.id === selfId) continue;
      if (other.ref === candidate.ref) throw new ArticleConflict('ref');
      if (articleSlugKeys(other.texts).some((key) => taken.has(key))) throw new ArticleConflict('slug');
    }
  }

  async create(record: ArticleRecord): Promise<Article> {
    this.assertFree(record);
    const now = new Date().toISOString();
    const article: Article = { ...record, id: randomUUID(), createdAt: now, updatedAt: now };
    this.articles.set(article.id, article);
    return article;
  }

  async list(filter: ArticleFilter, page: PageQuery): Promise<Page<Article>> {
    const found = [...this.articles.values()]
      .filter((article) => matches(article, filter))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return paginate(found, page);
  }

  async live(): Promise<readonly Article[]> {
    return [...this.articles.values()].filter((article) => article.status !== 'archived');
  }

  async findById(id: string): Promise<Article | null> {
    return this.articles.get(id) ?? null;
  }

  async findByRef(ref: string): Promise<Article | null> {
    return [...this.articles.values()].find((article) => article.ref === ref) ?? null;
  }

  async update(id: string, record: ArticleRecord): Promise<Article | null> {
    const current = this.articles.get(id);
    if (!current) return null;
    this.assertFree(record, id);
    const next: Article = { ...record, id, createdAt: current.createdAt, updatedAt: new Date().toISOString() };
    this.articles.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }
}
