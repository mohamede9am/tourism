import { cairoMoment, toMinutes } from '../../infra/days';
import type { Party } from '../availability';
import type { Booking } from '../bookings';
import type { Product, Slot } from './calendar';
import type { Refusal } from './channels.types';

/** A refusal in the words of the OCTO standard: https://docs.octo.travel */
export class OctoError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

const CODES: Readonly<Record<Refusal, string>> = {
  unknown_product: 'INVALID_PRODUCT_ID',
  no_place: 'UNPROCESSABLE_ENTITY',
  party_too_large: 'UNPROCESSABLE_ENTITY',
  needs_adult: 'UNPROCESSABLE_ENTITY',
  unknown_reservation: 'INVALID_BOOKING_UUID',
  already_cancelled: 'UNPROCESSABLE_ENTITY',
  in_past: 'UNPROCESSABLE_ENTITY',
};
export const octoRefusal = (refusal: Refusal): OctoError => new OctoError(CODES[refusal], refusal.replace(/_/g, ' '));

/** A tour sold one way still has one option in OCTO. */
export const ONLY_OPTION = 'default';
export const UNITS = ['adult', 'child'] as const;
export type UnitId = (typeof UNITS)[number];

const CONTACT = ['firstName', 'lastName', 'emailAddress', 'phoneNumber'];

const money = (minor: number) => ({
  original: minor,
  retail: minor,
  net: null,
  currency: 'USD',
  currencyPrecision: 2,
  includedTaxes: [],
});

const unit = (id: UnitId, { schedule }: Product) => ({
  id,
  internalName: id === 'adult' ? 'Adult' : 'Child',
  reference: null,
  type: id.toUpperCase(),
  requiredContactFields: [],
  restrictions: {
    minAge: 0,
    maxAge: 100,
    idRequired: false,
    minQuantity: id === 'adult' ? 1 : null,
    maxQuantity: schedule.maxPartySize,
    paxCount: 1,
    accompaniedBy: id === 'child' ? ['adult'] : [],
  },
});

const option = (product: Product, isDefault: boolean) => {
  const { schedule, level } = product;
  const chosen = schedule.levels.find((item) => item.id === level);
  return {
    id: level ?? ONLY_OPTION,
    default: isDefault,
    internalName: chosen?.en ?? 'Private tour',
    reference: null,
    availabilityLocalStartTimes: [schedule.startTime],
    cancellationCutoff: `${schedule.cutoffHours} hours`,
    cancellationCutoffAmount: schedule.cutoffHours,
    cancellationCutoffUnit: 'hour',
    requiredContactFields: CONTACT,
    restrictions: { minUnits: 1, maxUnits: schedule.maxPartySize },
    units: UNITS.map((id) => unit(id, product)),
  };
};

/** A tour with every level it is sold at. The levels are given together, the suggested one as the default. */
export const productView = (levels: readonly Product[]): object => {
  const [first] = levels;
  if (!first) return {};
  const { tour, schedule } = first;
  const suggested = schedule.levels.find((item) => item.suggested)?.id ?? first.level;
  return {
    id: tour.ref,
    internalName: tour.texts.en?.title ?? tour.ref,
    reference: tour.ref,
    locale: 'en',
    timeZone: 'Africa/Cairo',
    allowFreesale: false,
    instantConfirmation: true,
    instantDelivery: true,
    availabilityRequired: true,
    availabilityType: 'START_TIME',
    deliveryFormats: ['QRCODE'],
    deliveryMethods: ['VOUCHER'],
    redemptionMethod: 'DIGITAL',
    defaultCurrency: 'USD',
    availableCurrencies: ['USD'],
    pricingPer: 'UNIT',
    options: levels.map((product) => option(product, product.level === suggested)),
  };
};

const statusOf = (slot: Slot, { schedule }: Product): string => {
  if (slot.places === 0) return 'SOLD_OUT';
  return slot.places <= schedule.maxPartySize ? 'LIMITED' : 'AVAILABLE';
};

const endOf = ({ date }: Slot, { schedule, tour }: Product): string => {
  // A day tour ends the same day; a longer one is written as ending with it.
  const minutes = Math.min(toMinutes(schedule.startTime) + Math.round(tour.durationHours * 60), 23 * 60 + 59);
  const two = (value: number) => String(value).padStart(2, '0');
  return cairoMoment(date, `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`);
};

export interface Priced {
  readonly product: Product;
  readonly slot: Slot;
  /** The party's price, when the caller said who is coming. */
  readonly totalMinor?: number | undefined;
}

const cutoffAt = ({ startsAt, cutoffSeconds }: Slot): string =>
  new Date(Date.parse(startsAt) - cutoffSeconds * 1000).toISOString();

export const availabilityView = ({ product, slot, totalMinor }: Priced): object => ({
  id: slot.startsAt,
  localDateTimeStart: slot.startsAt,
  localDateTimeEnd: endOf(slot, product),
  utcCutoffAt: cutoffAt(slot),
  allDay: false,
  available: slot.places > 0,
  status: statusOf(slot, product),
  vacancies: slot.places,
  capacity: product.schedule.partiesPerDay * product.schedule.maxPartySize,
  maxUnits: product.schedule.maxPartySize,
  openingHours: [],
  unitPricing: [
    { unitId: 'adult', ...money(slot.adult[0]?.minor ?? 0) },
    { unitId: 'child', ...money(slot.child[0]?.minor ?? 0) },
  ],
  ...(totalMinor === undefined ? {} : { pricing: money(totalMinor) }),
});

export const calendarView = ({ product, slot, totalMinor }: Priced): object => ({
  localDate: slot.date,
  available: slot.places > 0,
  status: statusOf(slot, product),
  vacancies: slot.places,
  capacity: product.schedule.partiesPerDay * product.schedule.maxPartySize,
  openingHours: [],
  // The lowest a person can pay: the largest party's price.
  unitPricingFrom: [
    { unitId: 'adult', ...money(slot.adult.at(-1)?.minor ?? 0) },
    { unitId: 'child', ...money(slot.child.at(-1)?.minor ?? 0) },
  ],
  pricingFrom: money(totalMinor ?? slot.adult[0]?.minor ?? 0),
});

const STATUS = { confirmed: 'CONFIRMED', completed: 'CONFIRMED', cancelled: 'CANCELLED' } as const;

export const bookingStatus = (booking: Booking, now: Date): string => {
  if (booking.status !== 'pending') return STATUS[booking.status];
  return Date.parse(booking.channel?.holdExpiresAt ?? '') > now.getTime() ? 'ON_HOLD' : 'EXPIRED';
};

const unitItems = (booking: Booking, status: string) => {
  const { adults = 0, children = 0 } = booking.channel ?? {};
  const one = (unitId: UnitId, at: number) => ({
    uuid: `${booking.reference}-${unitId}-${at + 1}`,
    resellerReference: null,
    supplierReference: booking.reference,
    unitId,
    status,
    utcRedeemedAt: null,
    contact: null,
    ticket: null,
  });
  return [
    ...Array.from({ length: adults }, (_, at) => one('adult', at)),
    ...Array.from({ length: children }, (_, at) => one('child', at)),
  ];
};

const contactOf = (booking: Booking, status: string) => ({
  fullName: status === 'CONFIRMED' ? booking.customerName : null,
  firstName: null,
  lastName: null,
  emailAddress: booking.customerEmail ?? null,
  phoneNumber: booking.customerPhone ?? null,
  locales: [],
  postalCode: null,
  country: null,
  notes: null,
});

export interface BookingFacts {
  readonly booking: Booking;
  readonly slot: { readonly startsAt: string } | null;
  readonly now: Date;
}

/** What only some states of a booking have. Everything else is the same for all of them. */
const stateFields = ({ channel, updatedAt, reference }: Booking, status: string) => {
  const none = { utcExpiresAt: null, utcConfirmedAt: null, cancellation: null, voucher: null };
  if (status === 'ON_HOLD') return { ...none, utcExpiresAt: channel?.holdExpiresAt ?? null };
  if (status === 'CANCELLED') {
    return { ...none, cancellation: { refund: 'FULL', reason: null, utcCancelledAt: updatedAt } };
  }
  if (status !== 'CONFIRMED') return none;
  const deliveryOptions = [{ deliveryFormat: 'QRCODE', deliveryValue: reference }];
  return {
    ...none,
    utcConfirmedAt: updatedAt,
    voucher: { redemptionMethod: 'DIGITAL', utcRedeemedAt: null, deliveryOptions },
  };
};

export const bookingView = ({ booking, slot, now }: BookingFacts): object => {
  const status = bookingStatus(booking, now);
  const availability = slot && { id: slot.startsAt, localDateTimeStart: slot.startsAt, allDay: false };
  return {
    id: booking.reference,
    // The caller's own number, which makes asking twice safe.
    uuid: booking.externalReference,
    testMode: false,
    resellerReference: null,
    supplierReference: booking.reference,
    status,
    utcCreatedAt: booking.createdAt,
    utcUpdatedAt: booking.updatedAt,
    utcRedeemedAt: null,
    productId: booking.itemRef,
    optionId: booking.channel?.level?.id ?? ONLY_OPTION,
    cancellable: ['ON_HOLD', 'CONFIRMED'].includes(status),
    freesale: false,
    availabilityId: availability?.id ?? null,
    availability,
    contact: contactOf(booking, status),
    notes: null,
    deliveryMethods: ['VOUCHER'],
    unitItems: unitItems(booking, status),
    pricing: money(booking.totalMinor ?? 0),
    ...stateFields(booking, status),
  };
};

export const partyOfUnits = (units: readonly { id: string; quantity: number }[]): Party => {
  if (units.some(({ id }) => !(UNITS as readonly string[]).includes(id))) {
    throw new OctoError('INVALID_UNIT_ID', 'Only adult and child are sold');
  }
  const count = (wanted: UnitId) =>
    units.filter(({ id }) => id === wanted).reduce((sum, item) => sum + item.quantity, 0);
  return { adults: count('adult'), children: count('child') };
};
