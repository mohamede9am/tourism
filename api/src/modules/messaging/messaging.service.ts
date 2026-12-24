import type { Logger } from 'pino';
import type { SchedulesRepository } from '../availability';
import type { Booking, BookingsRepository } from '../bookings';
import { addDays, cairoClock } from '../../infra/days';
import { isDue } from './due';
import { HenaError, type HenaClient, type HenaTemplate } from './hena.client';
import { KINDS, type Kind, type Message, type MessagingRepository } from './messaging.types';
import { templateIdFor } from './template-state';
import { languageOf, valuesFor } from './templates';

export interface MessagingDeps {
  readonly messaging: MessagingRepository;
  readonly bookings: BookingsRepository;
  readonly schedules: SchedulesRepository;
  readonly hena: HenaClient;
  /** The customer's own page for a booking. */
  readonly linkTo: (booking: Booking) => string;
  readonly now: () => Date;
  readonly logger: Logger;
}

const MINUTE = 60_000;
/** How long a booking's change is looked at. A server that was down for a day still tells the customer. */
const LOOK_BACK_MS = 24 * 60 * MINUTE;
/** Longer than a call to Hena can take, so two servers never hold one message. */
const LEASE_MS = 2 * MINUTE;
/** The wait before each new try, in minutes. After the last one a person decides. */
const WAITS = [1, 5, 15, 60, 180] as const;
const AT_ONCE = 30;
const TEMPLATES_KEPT_MS = 10 * MINUTE;

/** Every booking a message could be about now: changed lately, starting tomorrow, or ended yesterday. */
const candidates = async ({ bookings, now }: MessagingDeps): Promise<Booking[]> => {
  const { day } = cairoClock(now());
  const [tomorrow, yesterday] = [addDays(day, 1), addDays(day, -1)];
  const found = await Promise.all([
    bookings.changedSince(new Date(now().getTime() - LOOK_BACK_MS)),
    bookings.between(tomorrow, tomorrow),
    bookings.between(yesterday, yesterday),
  ]);
  return [...new Map(found.flat().map((booking) => [booking.id, booking])).values()];
};

/** Writes down the messages that became due. What to send follows from the bookings, so nothing is lost in a crash. */
const plan = async (deps: MessagingDeps): Promise<number> => {
  const { messaging } = deps;
  const on = await messaging.switches();
  const kinds = KINDS.filter((kind) => on[kind]);
  if (kinds.length === 0) return 0;
  const wanted = async (kind: Kind, booking: Booking): Promise<boolean> => {
    if (!isDue(kind, booking, deps.now())) return false;
    // A confirmation is for bookings made since it was switched on, not for every old one somebody edits.
    if (kind === 'booking_confirmed') return booking.createdAt >= (on[kind] ?? '');
    // Someone who never heard that a booking exists is not told that it was cancelled.
    return kind !== 'booking_cancelled' || messaging.told(booking.id, 'booking_confirmed');
  };
  let added = 0;
  for (const booking of await candidates(deps)) {
    for (const kind of kinds) {
      if (!(await wanted(kind, booking))) continue;
      const row = { bookingId: booking.id, bookingReference: booking.reference, kind };
      if (await messaging.add(row, deps.now())) added += 1;
    }
  }
  return added;
};

const international = (phone: string): string => (phone.startsWith('+') ? phone : `+${phone}`);

/** The approved templates, asked for again every few minutes. */
export class Templates {
  private kept: { readonly at: number; readonly list: HenaTemplate[] } | null = null;

  constructor(
    private readonly hena: HenaClient,
    private readonly now: () => Date,
  ) {}

  async list(fresh = false): Promise<HenaTemplate[]> {
    const at = this.now().getTime();
    if (!fresh && this.kept && at - this.kept.at < TEMPLATES_KEPT_MS) return this.kept.list;
    this.kept = { at, list: await this.hena.templates() };
    return this.kept.list;
  }
}

const send = async (deps: MessagingDeps, templates: Templates, message: Message): Promise<void> => {
  const { messaging, hena } = deps;
  const booking = await deps.bookings.findById(message.bookingId);
  if (!booking || !isDue(message.kind, booking, deps.now())) {
    await messaging.change(message.id, ['waiting'], { status: 'skipped' });
    return;
  }
  const templateId = templateIdFor(await templates.list(), message.kind, languageOf(booking));
  // Approval can be minutes away, so this is waited for like any other passing trouble.
  if (!templateId) throw new HenaError('template_not_ready', true);
  const startTime = (await deps.schedules.get(booking.itemRef))?.startTime ?? null;
  const { test } = await hena.writeFirst({
    reference: message.id,
    phone: international(booking.customerPhone ?? ''),
    name: booking.customerName,
    templateId,
    values: valuesFor(message.kind, { booking, startTime, link: deps.linkTo(booking) }),
  });
  await messaging.change(message.id, ['waiting'], { status: 'accepted', ...(test ? { test } : {}) });
};

const deliver = async (deps: MessagingDeps, templates: Templates): Promise<void> => {
  for (let count = 0; count < AT_ONCE; count += 1) {
    const message = await deps.messaging.claim(deps.now(), LEASE_MS);
    if (!message) return;
    try {
      await send(deps, templates, message);
    } catch (error) {
      if (!(error instanceof HenaError)) throw error;
      const wait = WAITS[message.attempts - 1];
      const again = error.retryable && wait !== undefined;
      const nextTryAt = new Date(deps.now().getTime() + (wait ?? 0) * MINUTE).toISOString();
      deps.logger.warn({ message: message.id, kind: message.kind, code: error.code, again }, 'WhatsApp message held');
      await deps.messaging.change(message.id, ['waiting'], {
        status: again ? 'waiting' : 'failed',
        error: error.code,
        ...(again ? { nextTryAt } : {}),
      });
    }
  }
};

/** One round: write down what became due, then hand over what is waiting. */
export const sweep = async (deps: MessagingDeps, templates: Templates): Promise<void> => {
  await plan(deps);
  await deliver(deps, templates);
};

/** Runs a round every minute, one at a time. Answers how to stop it. */
export const startMessaging = (deps: MessagingDeps, everyMs = MINUTE): (() => void) => {
  const templates = new Templates(deps.hena, deps.now);
  let busy = false;
  const round = async (): Promise<void> => {
    if (busy) return;
    busy = true;
    try {
      await sweep(deps, templates);
    } catch (error) {
      deps.logger.error({ err: error }, 'WhatsApp round failed; the next one tries again');
    } finally {
      busy = false;
    }
  };
  const timer = setInterval(() => void round(), everyMs);
  void round();
  return () => clearInterval(timer);
};
