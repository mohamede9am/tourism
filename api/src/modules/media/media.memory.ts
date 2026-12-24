import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type { MediaItem, MediaPatch, MediaRecord, MediaRepository } from './media.types';

const wordsOf = (item: MediaItem): string =>
  `${item.alt.en} ${item.alt.ar} ${item.pages.join(' ')} ${item.origin}`.toLowerCase();

export class MemoryMediaRepository implements MediaRepository {
  private readonly items = new Map<string, MediaItem>();

  async create(record: MediaRecord): Promise<MediaItem> {
    const item: MediaItem = { ...record, id: randomUUID(), createdAt: new Date().toISOString() };
    this.items.set(item.id, item);
    return item;
  }

  async list(search: string | undefined, page: PageQuery): Promise<Page<MediaItem>> {
    const found = [...this.items.values()]
      .filter((item) => !search || wordsOf(item).includes(search.toLowerCase()))
      .reverse();
    return paginate(found, page);
  }

  async findById(id: string): Promise<MediaItem | null> {
    return this.items.get(id) ?? null;
  }

  async update(id: string, patch: MediaPatch): Promise<MediaItem | null> {
    const current = this.items.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: MediaItem = { ...current, ...defined };
    this.items.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.items.delete(id);
  }
}
