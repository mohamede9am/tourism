import { randomUUID } from 'node:crypto';
import type { PartnerRate, PartnerRepository, Payout, PayoutInput, RateInput, TripCost } from './partner.types';

export class MemoryPartnerRepository implements PartnerRepository {
  private readonly saved = new Map<string, PartnerRate>();
  private readonly written = new Map<string, TripCost>();
  private readonly paid = new Map<string, Payout>();

  async rates(): Promise<PartnerRate[]> {
    return [...this.saved.values()].sort(
      (a, b) => a.itemTitle.localeCompare(b.itemTitle) || b.startsOn.localeCompare(a.startsOn),
    );
  }

  async saveRate(input: RateInput): Promise<PartnerRate> {
    const same = [...this.saved.values()].find(
      ({ itemRef, startsOn }) => itemRef === input.itemRef && startsOn === input.startsOn,
    );
    const rate = { ...input, id: same?.id ?? randomUUID() };
    this.saved.set(rate.id, rate);
    return rate;
  }

  async removeRate(id: string): Promise<boolean> {
    return this.saved.delete(id);
  }

  async costs(bookingIds: readonly string[]): Promise<TripCost[]> {
    return bookingIds.flatMap((id) => this.written.get(id) ?? []);
  }

  async saveCost(cost: TripCost): Promise<void> {
    this.written.set(cost.bookingId, cost);
  }

  async removeCost(bookingId: string): Promise<void> {
    this.written.delete(bookingId);
  }

  async payouts(forMonth: string): Promise<Payout[]> {
    return [...this.paid.values()]
      .filter((payout) => payout.forMonth === forMonth)
      .sort((a, b) => a.paidOn.localeCompare(b.paidOn));
  }

  async addPayout(input: PayoutInput): Promise<Payout> {
    const payout = { ...input, id: randomUUID() };
    this.paid.set(payout.id, payout);
    return payout;
  }

  async voidPayout(id: string, at: Date): Promise<Payout | null> {
    const payout = this.paid.get(id);
    if (!payout) return null;
    const voided = { ...payout, voidedAt: payout.voidedAt ?? at.toISOString() };
    this.paid.set(id, voided);
    return voided;
  }
}
