import type { Page, PageQuery } from '../../infra/pagination';

/** The four messages the site sends by itself. Each is a WhatsApp template of the same name, once per language. */
export const KINDS = ['booking_confirmed', 'trip_reminder', 'review_request', 'booking_cancelled'] as const;
export type Kind = (typeof KINDS)[number];
export const LANGUAGES = ['en', 'ar'] as const;
export type Language = (typeof LANGUAGES)[number];

/**
 * `waiting` is ours: written down, not yet handed over. `accepted` means Hena has it; the next three are what WhatsApp
 * says about it. `skipped` is one whose moment passed before it could go, such as a reminder for a cancelled trip.
 */
export const MESSAGE_STATUSES = ['waiting', 'accepted', 'sent', 'delivered', 'read', 'failed', 'skipped'] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];
/** The message left us: the customer has it, or is about to. */
export const GONE: readonly MessageStatus[] = ['accepted', 'sent', 'delivered', 'read'];

/** One row for each booking and kind, so no message goes twice whatever restarts or repeats. */
export interface Message {
  readonly id: string;
  readonly bookingId: string;
  readonly bookingReference: string;
  readonly kind: Kind;
  readonly status: MessageStatus;
  readonly attempts: number;
  readonly nextTryAt: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** Hena's or WhatsApp's own short code for what went wrong. Never the text of a message or a phone number. */
  readonly error?: string;
  /** Simulated with a test key: nothing reached the customer. */
  readonly test?: boolean;
}

export type MessageChange = Pick<Message, 'status'> & Partial<Pick<Message, 'nextTryAt' | 'error' | 'test'>>;

/** For each message, when it was switched on. Null is off, which is how everything starts. */
export type Switches = Readonly<Record<Kind, string | null>>;
export const ALL_OFF: Switches = {
  booking_confirmed: null,
  trip_reminder: null,
  review_request: null,
  booking_cancelled: null,
};

export interface MessagingRepository {
  switches(): Promise<Switches>;
  setSwitches(switches: Switches): Promise<Switches>;
  /** Writes a message down once. Answers false when this booking already has one of this kind. */
  add(message: Pick<Message, 'bookingId' | 'bookingReference' | 'kind'>, now: Date): Promise<boolean>;
  /** Whether this message about this booking went out. */
  told(bookingId: string, kind: Kind): Promise<boolean>;
  /** Takes the oldest message due, for this server alone, until the lease runs out. */
  claim(now: Date, leaseMs: number): Promise<Message | null>;
  change(id: string, from: readonly MessageStatus[], change: MessageChange): Promise<Message | null>;
  list(page: PageQuery): Promise<Page<Message>>;
}
