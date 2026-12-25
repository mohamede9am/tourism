import { bookedLevel, levelOf, partySize, totalFor, type Party } from '../availability';
import { newReference, type Booking } from '../bookings';
import type { Channel } from '../integrations';
import { cairoClock } from '../../infra/days';
import { slotsOf, type CalendarDeps, type Product } from './calendar';
import { ChannelRefusal, sourceOf } from './channels.types';

/** As long as the platforms ask a place to be kept while their customer pays. */
export const HOLD_MINUTES = 60;

export interface HoldRequest {
  readonly channel: Channel;
  readonly product: Product;
  readonly date: string;
  readonly party: Party;
  /** The platform's own number for the sale. */
  readonly external: string;
  readonly minutes?: number;
}

const titleOf = ({ tour }: Product): string =>
  (tour.texts.en?.title ?? Object.values(tour.texts)[0]?.title ?? tour.ref).slice(0, 200);

const checkParty = ({ schedule }: Product, party: Party): void => {
  if (party.adults < 1) throw new ChannelRefusal('needs_adult', schedule.maxPartySize);
  if (partySize(party) > schedule.maxPartySize) throw new ChannelRefusal('party_too_large', schedule.maxPartySize);
};

const samePlace = (booking: Booking, { product, date, party }: HoldRequest): boolean =>
  booking.itemRef === product.schedule.tourRef &&
  booking.date === date &&
  booking.channel?.level?.id === product.level &&
  booking.channel?.adults === party.adults &&
  booking.channel.children === party.children;

const until = (deps: CalendarDeps, minutes: number): string =>
  new Date(deps.now().getTime() + minutes * 60_000).toISOString();

const isHeld = (booking: Booking, now: Date): boolean =>
  booking.status === 'pending' && Date.parse(booking.channel?.holdExpiresAt ?? '') > now.getTime();

const writeHold = (deps: CalendarDeps, request: HoldRequest): Promise<Booking> => {
  const { channel, product, date, party, external, minutes = HOLD_MINUTES } = request;
  const level = product.level ? levelOf(product.schedule, product.level) : null;
  const { commissionPercent } = product.listing;
  const totalMinor = totalFor(product.schedule, { ...party, level: product.level }, date);
  return deps.bookings.create(
    {
      // The platform sends the customer's details only once they have paid.
      customerName: 'Held by the platform',
      itemKind: 'tour',
      itemRef: product.schedule.tourRef,
      itemTitle: titleOf(product),
      date,
      partySize: partySize(party),
      source: sourceOf(channel),
      status: 'pending',
      externalReference: external,
      notes: '',
      ...(totalMinor === null ? {} : { totalMinor }),
    },
    newReference(),
    {
      channel: {
        adults: party.adults,
        children: party.children,
        holdExpiresAt: until(deps, minutes),
        ...(level ? { level: bookedLevel(level) } : {}),
        ...(commissionPercent === undefined ? {} : { commissionPercent }),
      },
    },
  );
};

/** The turn every booking of a day is taken in: the site's own checkout uses the same one, so no place sells twice. */
const inDayTurn = <T>(deps: CalendarDeps, booking: Pick<Booking, 'itemRef' | 'date'>, work: () => Promise<T>) =>
  deps.bookings.inTurn(`${booking.itemRef}|${booking.date}`, work);

/** Whether the day still has room for this sale, once the customer's own earlier try is out of the way. */
const roomFor = async (deps: CalendarDeps, request: HoldRequest, before: Booking | null): Promise<boolean> => {
  const { product, date } = request;
  const sameDay = before?.itemRef === product.schedule.tourRef && before.date === date;
  // They changed their mind before paying: their own hold must not stand in their way.
  if (sameDay && before.status === 'pending') await deps.bookings.settle(before.id, { status: 'cancelled' });
  // A paid sale is changed by booking it anew and cancelling the old one after, both for one party.
  if (sameDay && before.status === 'confirmed') return true;
  const [slot] = await slotsOf(deps, product, [date]);
  return Boolean(slot && slot.places > 0);
};

/** Keeps a place for a platform's customer while they pay there. Asked again for one sale, it keeps the same place. */
export const hold = (deps: CalendarDeps, request: HoldRequest): Promise<Booking> => {
  const { channel, product, date, party, external, minutes = HOLD_MINUTES } = request;
  checkParty(product, party);
  return inDayTurn(deps, { itemRef: product.schedule.tourRef, date }, async () => {
    const before = await deps.bookings.findByExternal(sourceOf(channel), external);
    if (before && isHeld(before, deps.now()) && samePlace(before, request)) {
      const longer = await deps.bookings.settle(before.id, { channel: { holdExpiresAt: until(deps, minutes) } });
      return longer ?? before;
    }
    if (!(await roomFor(deps, request, before))) throw new ChannelRefusal('no_place');
    return writeHold(deps, request);
  });
};

/** The customer as the platform sends them. Every field may be missing or written in a way we cannot keep. */
export interface Buyer {
  readonly name: string;
  readonly email?: string | undefined;
  readonly phone?: string | undefined;
  readonly language?: string | undefined;
  readonly pickup?: string | undefined;
  readonly notes: readonly string[];
  /** What the customer paid the platform, in US cents. Absent when it was paid in another currency. */
  readonly paidMinor?: number | undefined;
}

const PHONE = /^\+?[1-9]\d{6,14}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LANGUAGE = /^[a-z]{2}$/;

/** Who to call and write to, in the form bookings keep. Anything that does not fit is left for the notes. */
const contactOf = ({ phone = '', email = '', pickup = '' }: Buyer) => {
  const number = phone.replace(/[\s().-]/g, '');
  const address = email.trim();
  return {
    ...(PHONE.test(number) ? { customerPhone: number } : {}),
    ...(EMAIL.test(address) && address.length <= 200 ? { customerEmail: address } : {}),
    ...(pickup.trim() ? { pickup: pickup.trim().slice(0, 300) } : {}),
  };
};

const detailsOf = ({ totalMinor }: Booking, buyer: Buyer) => {
  const { paidMinor, phone } = buyer;
  const contact = contactOf(buyer);
  const notes = buyer.notes.map((note) => note.trim()).filter(Boolean);
  if (phone && !contact.customerPhone) notes.push(`Phone as sent: ${phone}`);
  // A platform may round, discount or set its own price. The sale stands; the team sees the difference.
  const differs = paidMinor !== undefined && totalMinor !== undefined && paidMinor !== totalMinor;
  if (differs) notes.push(`Our price was $${(totalMinor / 100).toFixed(2)}`);
  return {
    customerName: buyer.name.trim().slice(0, 120) || 'Name not sent',
    notes: notes.join('\n').slice(0, 2000),
    ...contact,
    ...(paidMinor === undefined ? {} : { totalMinor: paidMinor }),
  };
};

export interface Sale {
  readonly channel: Channel;
  readonly reference: string;
}

/** A platform's own booking. One of another platform, or of the site, is as if it did not exist. */
export const findSale = async (deps: CalendarDeps, { channel, reference }: Sale): Promise<Booking> => {
  const booking = await deps.bookings.findByReference(reference);
  if (!booking?.channel || booking.source !== sourceOf(channel)) throw new ChannelRefusal('unknown_reservation');
  return booking;
};

/** The customer paid. Said twice, it is still one booking. */
export const confirm = async (deps: CalendarDeps, sale: Sale, buyer: Buyer): Promise<Booking> => {
  const { itemRef, date } = await findSale(deps, sale);
  return inDayTurn(deps, { itemRef, date }, async () => {
    const booking = await findSale(deps, sale);
    if (booking.status === 'confirmed' || booking.status === 'completed') return booking;
    if (!isHeld(booking, deps.now())) throw new ChannelRefusal('unknown_reservation');
    await deps.bookings.update(booking.id, detailsOf(booking, buyer));
    const language = buyer.language?.toLowerCase().slice(0, 2) ?? '';
    const done = await deps.bookings.settle(booking.id, {
      status: 'confirmed',
      ...(LANGUAGE.test(language) ? { channel: { guideLanguage: language } } : {}),
    });
    return done ?? booking;
  });
};

/** Lets go of a place that was held and never paid for. */
export const release = async (deps: CalendarDeps, sale: Sale): Promise<Booking> => {
  const booking = await findSale(deps, sale);
  if (booking.status === 'cancelled') return booking;
  if (booking.status !== 'pending') throw new ChannelRefusal('unknown_reservation');
  return (await deps.bookings.settle(booking.id, { status: 'cancelled' })) ?? booking;
};

/** Cancels a sale. The platform decides by its own rules what the customer gets back. */
export const cancel = async (deps: CalendarDeps, sale: Sale): Promise<Booking> => {
  const booking = await findSale(deps, sale);
  if (booking.status === 'cancelled') throw new ChannelRefusal('already_cancelled');
  if (booking.status === 'completed' || booking.date < cairoClock(deps.now()).day) throw new ChannelRefusal('in_past');
  return (await deps.bookings.settle(booking.id, { status: 'cancelled' })) ?? booking;
};
