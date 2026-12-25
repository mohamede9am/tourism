import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type {
  Channel,
  Listing,
  ListingFilter,
  ListingInput,
  ListingPatch,
  ListingStatus,
  ListingsRepository,
} from './integrations.types';

export class MemoryListingsRepository implements ListingsRepository {
  private readonly listings = new Map<string, Listing>();

  async create(input: ListingInput): Promise<Listing> {
    const now = new Date().toISOString();
    const listing: Listing = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    this.listings.set(listing.id, listing);
    return listing;
  }

  async list(filter: ListingFilter, page: PageQuery): Promise<Page<Listing>> {
    const found = [...this.listings.values()]
      .filter((item) => !filter.channel || item.channel === filter.channel)
      .filter((item) => !filter.status || item.status === filter.status)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return paginate(found, page);
  }

  async findById(id: string): Promise<Listing | null> {
    return this.listings.get(id) ?? null;
  }

  async update(id: string, patch: ListingPatch): Promise<Listing | null> {
    const current = this.listings.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Listing = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.listings.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.listings.delete(id);
  }

  async all(): Promise<Listing[]> {
    return [...this.listings.values()];
  }

  async statuses(): Promise<{ channel: Channel; status: ListingStatus }[]> {
    return [...this.listings.values()].map(({ channel, status }) => ({ channel, status }));
  }
}
