import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  PackageConflict,
  packageSlugKeys,
  type Package,
  type PackageFilter,
  type PackageInput,
  type PackagesRepository,
} from './packages.types';

const wordsOf = (item: Package): string =>
  [item.ref, ...Object.values(item.texts).map((text) => text.title)].join(' ').toLowerCase();

export class MemoryPackagesRepository implements PackagesRepository {
  private readonly items = new Map<string, Package>();

  private assertFree(candidate: PackageInput, selfId?: string): void {
    const taken = new Set(packageSlugKeys(candidate.texts));
    for (const other of this.items.values()) {
      if (other.id === selfId) continue;
      if (other.ref === candidate.ref) throw new PackageConflict('ref');
      if (packageSlugKeys(other.texts).some((key) => taken.has(key))) throw new PackageConflict('slug');
    }
  }

  async create(input: PackageInput): Promise<Package> {
    this.assertFree(input);
    const now = new Date().toISOString();
    const item: Package = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    this.items.set(item.id, item);
    return item;
  }

  async list(filter: PackageFilter, page: PageQuery): Promise<Page<Package>> {
    const found = [...this.items.values()]
      .filter((item) => !filter.status || item.status === filter.status)
      .filter((item) => !filter.search || wordsOf(item).includes(filter.search.toLowerCase()))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return paginate(found, page);
  }

  async findById(id: string): Promise<Package | null> {
    return this.items.get(id) ?? null;
  }

  async replace(id: string, input: PackageInput): Promise<Package | null> {
    const current = this.items.get(id);
    if (!current) return null;
    const next: Package = {
      ...input,
      ref: current.ref,
      id,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.assertFree(next, id);
    this.items.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.items.delete(id);
  }
}
