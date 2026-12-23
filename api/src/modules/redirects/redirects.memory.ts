import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type { Redirect, RedirectInput, RedirectReason, RedirectsRepository } from './redirects.types';

export class MemoryRedirectsRepository implements RedirectsRepository {
  private readonly items = new Map<string, Redirect>();

  async list(search: string | undefined, page: PageQuery): Promise<Page<Redirect>> {
    const found = [...this.items.values()]
      .filter((item) => !search || `${item.from} ${item.to}`.includes(search))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return paginate(found, page);
  }

  async all(): Promise<readonly Redirect[]> {
    return [...this.items.values()];
  }

  async findByFrom(from: string): Promise<Redirect | null> {
    return this.items.get(from) ?? null;
  }

  async put(input: RedirectInput, reason: RedirectReason): Promise<Redirect> {
    const id = this.items.get(input.from)?.id ?? randomUUID();
    const saved: Redirect = { ...input, id, reason, createdAt: new Date().toISOString() };
    this.items.set(input.from, saved);
    return saved;
  }

  async repoint(from: string, to: string): Promise<void> {
    for (const item of [...this.items.values()]) {
      if (item.to !== from) continue;
      if (item.from === to) this.items.delete(item.from);
      else this.items.set(item.from, { ...item, to });
    }
  }

  async removeByFrom(from: string): Promise<void> {
    this.items.delete(from);
  }

  async remove(id: string): Promise<boolean> {
    const item = [...this.items.values()].find((entry) => entry.id === id);
    return item ? this.items.delete(item.from) : false;
  }
}
