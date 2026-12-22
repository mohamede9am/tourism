import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  AttractionConflict,
  attractionSlugKeys,
  type Attraction,
  type AttractionFilter,
  type AttractionInput,
  type AttractionPatch,
  type AttractionsRepository,
} from './attractions.types';

const matches = (place: Attraction, filter: AttractionFilter): boolean => {
  const names = Object.values(place.texts)
    .map((text) => text.name)
    .join(' ')
    .toLowerCase();
  return (
    (!filter.status || place.status === filter.status) &&
    (!filter.search || `${place.ref} ${names}`.includes(filter.search.toLowerCase()))
  );
};

export class MemoryAttractionsRepository implements AttractionsRepository {
  private readonly places = new Map<string, Attraction>();

  private assertFree(candidate: Pick<Attraction, 'ref' | 'texts'>, selfId?: string): void {
    const taken = new Set(attractionSlugKeys(candidate.texts));
    for (const other of this.places.values()) {
      if (other.id === selfId) continue;
      if (other.ref === candidate.ref) throw new AttractionConflict('ref');
      if (attractionSlugKeys(other.texts).some((key) => taken.has(key))) throw new AttractionConflict('slug');
    }
  }

  async create(input: AttractionInput): Promise<Attraction> {
    this.assertFree(input);
    const now = new Date().toISOString();
    const place: Attraction = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    this.places.set(place.id, place);
    return place;
  }

  async list(filter: AttractionFilter, page: PageQuery): Promise<Page<Attraction>> {
    const found = [...this.places.values()]
      .filter((place) => matches(place, filter))
      .sort((a, b) => a.ref.localeCompare(b.ref));
    return paginate(found, page);
  }

  async findById(id: string): Promise<Attraction | null> {
    return this.places.get(id) ?? null;
  }

  async update(id: string, patch: AttractionPatch): Promise<Attraction | null> {
    const current = this.places.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Attraction = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.assertFree(next, id);
    this.places.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.places.delete(id);
  }
}
