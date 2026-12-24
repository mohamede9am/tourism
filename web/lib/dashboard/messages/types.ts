export const MESSAGE_KINDS = ['booking_confirmed', 'trip_reminder', 'review_request', 'booking_cancelled'] as const;
export type MessageKind = (typeof MESSAGE_KINDS)[number];
export type MessageStatus = 'waiting' | 'accepted' | 'sent' | 'delivered' | 'read' | 'failed' | 'skipped';
export type TemplateState = 'ready' | 'missing' | 'not_approved' | 'other_blanks';

export interface MessageTemplate {
  readonly kind: MessageKind;
  readonly language: 'en' | 'ar';
  readonly text: string;
  /** Null when Hena could not be asked. */
  readonly state: TemplateState | null;
}

export interface MessagingView {
  readonly ready: boolean;
  readonly missing: readonly string[];
  readonly mode: 'test' | 'live' | null;
  /** Hena's code for why the templates could not be read. */
  readonly problem: string | null;
  readonly on: Readonly<Record<MessageKind, boolean>>;
  readonly templates: readonly MessageTemplate[];
}

export interface SentMessage {
  readonly id: string;
  readonly bookingReference: string;
  readonly kind: MessageKind;
  readonly status: MessageStatus;
  readonly attempts: number;
  readonly createdAt: string;
  readonly error?: string;
  readonly test?: boolean;
}
