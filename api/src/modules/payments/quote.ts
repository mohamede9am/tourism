import {
  bookedLevel,
  contextFor,
  extrasFor,
  isOpen,
  levelOf,
  partySize,
  stateOf,
  totalFor,
  type DayState,
  type TourSchedule,
} from '../availability';
import type { BookedExtra, BookedLevel } from '../bookings';
import type { Tour } from '../catalog';
import { accepts, discountOn } from '../coupons';
import { cairoClock } from '../../infra/days';
import { HttpError } from '../../infra/http';
import type { CheckoutDeps, QuoteRequest } from './checkout.types';

/** The price in its parts, in US cents. `totalMinor` is what is charged. */
export interface Price {
  readonly tourMinor: number;
  readonly extras: readonly BookedExtra[];
  readonly level?: BookedLevel;
  readonly discountMinor: number;
  readonly code?: string;
  readonly totalMinor: number;
}

export interface Offer {
  readonly tour: Tour;
  readonly schedule: TourSchedule;
  readonly price: Price;
}

/** Why a day cannot be booked, as a code the site translates. Null for a day that can. */
const refusalOf = (state: DayState): HttpError | null => {
  if (isOpen(state)) return null;
  if (state === 'full') return new HttpError(409, 'sold_out', 'That day is fully booked');
  if (state === 'too_late') return new HttpError(409, 'too_late', 'That day can no longer be booked online');
  return new HttpError(409, 'day_closed', 'The tour does not run on that day');
};

const notBookable = (): HttpError => new HttpError(409, 'not_bookable', 'This tour is not booked online');

/** What a code takes off, or a refusal. The same answer for a wrong code, a finished one and one for other tours. */
const discount = async (
  deps: CheckoutDeps,
  { tourRef, code }: QuoteRequest,
  tourMinor: number,
): Promise<{ discountMinor: number; code?: string }> => {
  if (!code) return { discountMinor: 0 };
  const coupon = await deps.coupons.find(code);
  const used = coupon?.maxUses === undefined ? 0 : await deps.bookings.holdingCode(code, deps.now());
  if (!accepts(coupon, { tourRef, today: cairoClock(deps.now()).day, used })) {
    throw new HttpError(409, 'code_refused', 'This code does not work for this booking');
  }
  return { discountMinor: discountOn(coupon, tourMinor), code };
};

const priceOf = async (deps: CheckoutDeps, schedule: TourSchedule, request: QuoteRequest): Promise<Price> => {
  const level = levelOf(schedule, request.level);
  if (level === undefined) throw new HttpError(409, 'level_gone', 'That level is no longer offered');
  const tourMinor = totalFor(schedule, request, request.date);
  if (tourMinor === null) throw notBookable();
  const extras = extrasFor(schedule, request.extras, request);
  if (!extras) throw new HttpError(409, 'extra_gone', 'One of the extras is no longer offered');
  const off = await discount(deps, request, tourMinor);
  const added = extras.reduce((sum, item) => sum + item.totalMinor, 0);
  const chosen = level ? { level: bookedLevel(level) } : {};
  return { tourMinor, extras, ...chosen, ...off, totalMinor: tourMinor - off.discountMinor + added };
};

/** Checks a request against the tour, its schedule and the day, and answers what it would cost. */
export const quote = async (deps: CheckoutDeps, request: QuoteRequest): Promise<Offer> => {
  const [tour, schedule] = await Promise.all([
    deps.tours.findPublishedByRef(request.tourRef),
    deps.schedules.get(request.tourRef),
  ]);
  if (!tour || !schedule?.enabled) throw notBookable();
  if (partySize(request) > schedule.maxPartySize) {
    throw new HttpError(409, 'party_too_large', `Online booking takes up to ${schedule.maxPartySize} people`);
  }
  const refusal = refusalOf(stateOf(await contextFor(deps, schedule, [request.date]), request.date));
  if (refusal) throw refusal;
  return { tour, schedule, price: await priceOf(deps, schedule, request) };
};
