import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import type { Payment, PaymentChange, PaymentDraft, PaymentStatus, PaymentsRepository } from './payments.types';

export class MemoryPaymentsRepository implements PaymentsRepository {
  private readonly payments = new Map<string, Payment>();

  async create(draft: PaymentDraft): Promise<Payment> {
    const now = new Date().toISOString();
    const payment: Payment = {
      ...draft,
      id: randomUUID().replace(/-/g, ''),
      status: 'created',
      createdAt: now,
      updatedAt: now,
    };
    this.payments.set(payment.id, payment);
    return payment;
  }

  async findById(id: string): Promise<Payment | null> {
    return this.payments.get(id) ?? null;
  }

  async findByBooking(bookingId: string): Promise<Payment | null> {
    const found = [...this.payments.values()].filter((item) => item.bookingId === bookingId);
    return found.sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0] ?? null;
  }

  async findByTransaction(transactionId: string): Promise<Payment | null> {
    return [...this.payments.values()].find((item) => item.transactionId === transactionId) ?? null;
  }

  async move(id: string, from: readonly PaymentStatus[], change: PaymentChange): Promise<Payment | null> {
    const current = this.payments.get(id);
    if (!current || !from.includes(current.status)) return null;
    const next: Payment = { ...current, ...change, updatedAt: new Date().toISOString() };
    this.payments.set(id, next);
    return next;
  }

  async list(page: PageQuery): Promise<Page<Payment>> {
    return paginate(
      [...this.payments.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      page,
    );
  }
}
