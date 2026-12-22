import type { Page, PageQuery } from '../../infra/pagination';

/** The payment providers. Only an adapter knows a provider's API; adding one is one entry here plus its adapter. */
export const PAYMENT_PROVIDERS = ['stripe', 'kashier'] as const;
export type PaymentProvider = (typeof PAYMENT_PROVIDERS)[number];

/**
 * `created`: the customer was sent to pay. `paid`: the provider confirmed the money. `expired`: the page ran out
 * unpaid. `failed`: the provider could not open a page. `refunded`: the money went back. `mismatch`: something was
 * paid that is not what was asked, so a person has to look before anything is confirmed.
 */
export const PAYMENT_STATUSES = ['created', 'paid', 'expired', 'failed', 'refunded', 'mismatch'] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export interface PaymentDraft {
  readonly bookingId: string;
  readonly bookingReference: string;
  readonly provider: PaymentProvider;
  /** The price of the booking in US cents: what the site showed. */
  readonly amountMinor: number;
  /** What the provider is asked to charge. The same as the price, unless Kashier charges in pounds. */
  readonly chargeMinor: number;
  readonly chargeCurrency: 'USD' | 'EGP';
  /** Pounds per dollar in millionths, when the charge was converted. */
  readonly rateMicro?: number;
}

export interface Payment extends PaymentDraft {
  readonly id: string;
  readonly status: PaymentStatus;
  /** The provider's id for the payment page: a Stripe session, a Kashier session. */
  readonly providerRef?: string;
  /** The provider's id for the money itself: a Stripe payment intent, a Kashier transaction. */
  readonly transactionId?: string;
  /** Why a person has to look, when the status is `mismatch` or `failed`. */
  readonly note?: string;
  readonly paidAt?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface PaymentChange {
  readonly status?: PaymentStatus;
  readonly providerRef?: string;
  readonly transactionId?: string;
  readonly note?: string;
  readonly paidAt?: string;
}

export interface PaymentsRepository {
  create(draft: PaymentDraft): Promise<Payment>;
  findById(id: string): Promise<Payment | null>;
  /** The newest payment of a booking. */
  findByBooking(bookingId: string): Promise<Payment | null>;
  findByTransaction(transactionId: string): Promise<Payment | null>;
  /**
   * Applies the change only while the payment is in one of `from`, and answers null otherwise. This is what makes a
   * webhook that arrives twice count once.
   */
  move(id: string, from: readonly PaymentStatus[], change: PaymentChange): Promise<Payment | null>;
  list(page: PageQuery): Promise<Page<Payment>>;
}

/**
 * What a provider's webhook means here, the same for every provider. The adapters turn their own events into these;
 * one place applies them to payments and bookings. Amounts are integer minor units of `currency`.
 */
export type PaymentEvent =
  | {
      readonly kind: 'paid';
      readonly provider: PaymentProvider;
      readonly paymentId: string;
      readonly amountMinor: number;
      /** A second reading of the amount, when the provider's format leaves two (Kashier). */
      readonly amountAltMinor?: number;
      readonly currency: string;
      readonly providerRef?: string;
      readonly transactionId?: string;
    }
  | { readonly kind: 'expired'; readonly provider: PaymentProvider; readonly paymentId: string }
  | {
      readonly kind: 'refunded';
      readonly provider: PaymentProvider;
      /** Our payment id, when the provider names it (Kashier). */
      readonly paymentId?: string;
      /** The provider's id for the money that went back (Stripe's payment intent). */
      readonly transactionId?: string;
    }
  | { readonly kind: 'ignored'; readonly reason: string };

/** A provider event that cannot be read. The webhook answers an error, so the provider sends it again. */
export class PaymentEventError extends Error {}

export const ignored = (reason: string): PaymentEvent => ({ kind: 'ignored', reason });
