import { CodeTaken, type Coupon, type CouponChange, type CouponInput, type CouponsRepository } from './coupons.types';

export class MemoryCouponsRepository implements CouponsRepository {
  private readonly coupons = new Map<string, Coupon>();

  async create(input: CouponInput): Promise<Coupon> {
    if (this.coupons.has(input.code)) throw new CodeTaken();
    const coupon = { ...input, createdAt: new Date().toISOString() };
    this.coupons.set(input.code, coupon);
    return coupon;
  }

  async replace(code: string, change: CouponChange): Promise<Coupon | null> {
    const before = this.coupons.get(code);
    if (!before) return null;
    const coupon = { ...change, code, createdAt: before.createdAt };
    this.coupons.set(code, coupon);
    return coupon;
  }

  async find(code: string): Promise<Coupon | null> {
    return this.coupons.get(code) ?? null;
  }

  async list(): Promise<Coupon[]> {
    return [...this.coupons.values()].reverse();
  }
}
