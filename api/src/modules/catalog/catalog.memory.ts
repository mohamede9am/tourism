import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  TourConflict,
  slugKeys,
  type Tour,
  type TourFilter,
  type TourInput,
  type TourPatch,
  type ToursRepository,
} from './catalog.types';

const matches = (tour: Tour, filter: TourFilter): boolean => {
  const titles = Object.values(tour.texts)
    .map((text) => text.title)
    .join(' ')
    .toLowerCase();
  return (
    (!filter.status || tour.status === filter.status) &&
    (!filter.search || `${tour.ref} ${titles}`.includes(filter.search.toLowerCase()))
  );
};

export class MemoryToursRepository implements ToursRepository {
  private readonly tours = new Map<string, Tour>();

  /** The same two rules the Mongo unique indexes enforce. */
  private assertFree(candidate: Pick<Tour, 'ref' | 'texts'>, selfId?: string): void {
    const taken = new Set(slugKeys(candidate.texts));
    for (const other of this.tours.values()) {
      if (other.id === selfId) continue;
      if (other.ref === candidate.ref) throw new TourConflict('ref');
      if (slugKeys(other.texts).some((key) => taken.has(key))) throw new TourConflict('slug');
    }
  }

  async create(input: TourInput): Promise<Tour> {
    this.assertFree(input);
    const now = new Date().toISOString();
    const tour: Tour = { ...input, id: randomUUID(), createdAt: now, updatedAt: now };
    this.tours.set(tour.id, tour);
    return tour;
  }

  async list(filter: TourFilter, page: PageQuery): Promise<Page<Tour>> {
    const found = [...this.tours.values()]
      .filter((tour) => matches(tour, filter))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return paginate(found, page);
  }

  async findPublishedByRef(ref: string): Promise<Tour | null> {
    return [...this.tours.values()].find((tour) => tour.ref === ref && tour.status === 'published') ?? null;
  }

  async findById(id: string): Promise<Tour | null> {
    return this.tours.get(id) ?? null;
  }

  async update(id: string, patch: TourPatch): Promise<Tour | null> {
    const current = this.tours.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const { fromPriceMinor, ...rest }: Tour = { ...current, ...defined, updatedAt: new Date().toISOString() };
    const next: Tour = { ...rest, ...(typeof fromPriceMinor === 'number' ? { fromPriceMinor } : {}) };
    this.assertFree(next, id);
    this.tours.set(id, next);
    return next;
  }

  async remove(id: string): Promise<boolean> {
    return this.tours.delete(id);
  }
}
