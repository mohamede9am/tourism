import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type {
  Booking,
  BookingChange,
  BookingFilter,
  BookingInput,
  BookingPatch,
  BookingsRepository,
  OnlineDetails,
} from './bookings.types';

export class MemoryBookingsRepository implements BookingsRepository {
  private readonly bookings = new Map<string, Booking>();
  private readonly turns = new Map<string, Promise<unknown>>();

  inTurn<T>(key: string, work: () => Promise<T>): Promise<T> {
    const mine = (this.turns.get(key) ?? Promise.resolve()).then(work, work);
    this.turns.set(key, mine);
    return mine;
  }

  async create(input: BookingInput, reference: string, online?: OnlineDetails): Promise<Booking> {
    const now = new Date().toISOString();
    const booking: Booking = {
      ...input,
      ...(online ? { online } : {}),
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

  async forItem(itemRef: string, from: string, to: string): Promise<Booking[]> {
    return (await this.between(from, to))
      .filter((item) => item.itemRef === itemRef)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
  }

  async settle(id: string, change: BookingChange): Promise<Booking | null> {
    const current = this.bookings.get(id);
    if (!current) return null;
    const online = current.online && change.online ? { ...current.online, ...change.online } : current.online;
    const next: Booking = {
      ...current,
      ...(change.status ? { status: change.status } : {}),
      ...(online ? { online } : {}),
      updatedAt: new Date().toISOString(),
    };
    this.bookings.set(id, next);
    return next;
  }
}
