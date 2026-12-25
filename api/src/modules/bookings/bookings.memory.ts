import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  holdsPlace,
  type CodeResult,
  type Booking,
  type BookingChange,
  type BookingFilter,
  type BookingInput,
  type BookingOrigin,
  type BookingPatch,
  type BookingSource,
  type BookingsRepository,
  type OnlineDetails,
} from './bookings.types';

const NO_RESULT: CodeResult = { bookings: 0, guests: 0, totalMinor: 0, discountMinor: 0 };

export class MemoryBookingsRepository implements BookingsRepository {
  private readonly bookings = new Map<string, Booking>();
  private readonly turns = new Map<string, Promise<unknown>>();

  inTurn<T>(key: string, work: () => Promise<T>): Promise<T> {
    const mine = (this.turns.get(key) ?? Promise.resolve()).then(work, work);
    this.turns.set(key, mine);
    return mine;
  }

  private online(): (Booking & { online: OnlineDetails })[] {
    return [...this.bookings.values()].filter((item): item is Booking & { online: OnlineDetails } => !!item.online);
  }

  async holdingCode(code: string, now: Date): Promise<number> {
    return this.online().filter((item) => item.online.code === code && holdsPlace(item, now)).length;
  }

  async byCode(): Promise<ReadonlyMap<string, CodeResult>> {
    const results = new Map<string, CodeResult>();
    for (const { online, partySize, totalMinor = 0 } of this.online()) {
      if (!online.code || online.paymentStatus !== 'paid') continue;
      const { bookings, ...sum } = results.get(online.code) ?? NO_RESULT;
      results.set(online.code, {
        bookings: bookings + 1,
        guests: sum.guests + partySize,
        totalMinor: sum.totalMinor + totalMinor,
        discountMinor: sum.discountMinor + (online.discountMinor ?? 0),
      });
    }
    return results;
  }

  async startedOnline(since: Date): Promise<Booking[]> {
    return this.online()
      .filter(({ createdAt }) => createdAt >= since.toISOString())
      .reverse();
  }

  async changedSince(since: Date): Promise<Booking[]> {
    return [...this.bookings.values()].filter(({ updatedAt }) => updatedAt >= since.toISOString());
  }

  async create(input: BookingInput, reference: string, origin: BookingOrigin = {}): Promise<Booking> {
    const now = new Date().toISOString();
    const booking: Booking = {
      ...input,
      ...origin,
      id: randomUUID(),
      reference,
      createdAt: now,
      updatedAt: now,
    };
    this.bookings.set(booking.id, booking);
    return booking;
  }

  async list(filter: BookingFilter, page: PageQuery): Promise<Page<Booking>> {
    const found = [...this.bookings.values()]
      .filter((item) => !filter.status || item.status === filter.status)
      .filter((item) => !filter.source || item.source === filter.source)
      .sort((a, b) => b.date.localeCompare(a.date));
    return paginate(found, page);
  }

  async findById(id: string): Promise<Booking | null> {
    return this.bookings.get(id) ?? null;
  }

  async update(id: string, patch: BookingPatch): Promise<Booking | null> {
    const current = this.bookings.get(id);
    if (!current) return null;
    const defined = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const next: Booking = { ...current, ...defined, updatedAt: new Date().toISOString() };
    this.bookings.set(id, next);
    return next;
  }

  async between(from: string, to: string): Promise<Booking[]> {
    return [...this.bookings.values()]
      .filter((item) => item.date <= to && (item.endDate ?? item.date) >= from)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async findByReference(reference: string): Promise<Booking | null> {
    return [...this.bookings.values()].find((item) => item.reference === reference) ?? null;
  }

  async findByExternal(source: BookingSource, externalReference: string): Promise<Booking | null> {
    const found = [...this.bookings.values()]
      .filter((item) => item.source === source && item.externalReference === externalReference)
      .reverse();
    return found.find((item) => item.status !== 'cancelled') ?? found[0] ?? null;
  }

  async forItem(itemRef: string, from: string, to: string): Promise<Booking[]> {
    return (await this.between(from, to))
      .filter((item) => item.itemRef === itemRef)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
  }

  async settle(id: string, change: BookingChange): Promise<Booking | null> {
    const current = this.bookings.get(id);
    if (!current) return null;
    const online = current.online && change.online ? { ...current.online, ...change.online } : current.online;
    const channel = current.channel && change.channel ? { ...current.channel, ...change.channel } : current.channel;
    const next: Booking = {
      ...current,
      ...(change.status ? { status: change.status } : {}),
      ...(online ? { online } : {}),
      ...(channel ? { channel } : {}),
      updatedAt: new Date().toISOString(),
    };
    this.bookings.set(id, next);
    return next;
  }
}
