import { Router, type Request, type RequestHandler } from 'express';
import type { ZodTypeAny, z } from 'zod';
import { cairoClock, dayDiff, daysFrom } from '../../infra/days';
import { writeDown, type CallFacts, type ChannelDeps } from './call-log';
import { findProduct, productsOf, slotsOf, type Product } from './calendar';
import { sameSecret, type ChannelsConfig } from './channels.config';
import { ChannelRefusal } from './channels.types';
import {
  availabilityQuery,
  bookBody,
  cancelBookingBody,
  cancelReservationBody,
  notifyBody,
  reserveBody,
} from './gyg.schema';
import { GygError, bookedView, buyerOf, gygRefusal, partyOf, slotView } from './gyg.shape';
import { cancel, confirm, findSale, hold, release } from './reservations';

export type GygDeps = ChannelDeps & { readonly config: ChannelsConfig };

const CHANNEL = 'getyourguide';
/** They ask for up to a year; more than that is a mistake. */
const MAX_DAYS = 400;

const read = <S extends ZodTypeAny>(schema: S, input: unknown): z.infer<S> => {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const [issue] = result.error.issues;
  throw new GygError('VALIDATION_FAILURE', `${issue?.path.join('.') || 'body'}: ${issue?.message ?? 'not valid'}`);
};

const signedIn = ({ gygInbound }: ChannelsConfig, req: Request): boolean => {
  const [scheme = '', encoded = ''] = (req.headers.authorization ?? '').split(' ');
  if (!gygInbound || scheme.toLowerCase() !== 'basic') return false;
  return sameSecret(Buffer.from(encoded, 'base64').toString('utf8'), `${gygInbound.user}:${gygInbound.password}`);
};

const asGygError = (error: unknown): GygError | null => {
  if (error instanceof GygError) return error;
  return error instanceof ChannelRefusal ? gygRefusal(error.refusal, error.max) : null;
};

/** The product a call names, and its facts for the log. */
const productFor = async (deps: GygDeps, id: string): Promise<Product> => {
  const product = await findProduct(deps, CHANNEL, id);
  if (!product) throw new ChannelRefusal('unknown_product');
  return product;
};

interface Answer extends CallFacts {
  readonly data: unknown;
}

const dayOf = (moment: string): string => cairoClock(new Date(moment)).day;

const availabilities = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { productId, fromDateTime, toDateTime } = read(availabilityQuery, req.query);
  const product = await productFor(deps, productId);
  const from = dayOf(fromDateTime);
  const count = Math.min(dayDiff(from, dayOf(toDateTime)) + 1, MAX_DAYS);
  const [start, end] = [Date.parse(fromDateTime), Date.parse(toDateTime)];
  const slots = (count > 0 ? await slotsOf(deps, product, daysFrom(from, count)) : []).filter(({ startsAt }) => {
    const at = Date.parse(startsAt);
    return at >= start && at <= end;
  });
  return { data: { availabilities: slots.map((slot) => slotView(productId, slot)) }, product: productId };
};

const reserve = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { data } = read(reserveBody, req.body);
  const party = partyOf(data.bookingItems);
  const product = await productFor(deps, data.productId);
  const external = data.gygBookingReference;
  const booking = await hold(deps, { channel: CHANNEL, product, date: dayOf(data.dateTime), party, external });
  return {
    data: { reservationReference: booking.reference, reservationExpiration: booking.channel?.holdExpiresAt },
    product: data.productId,
    reference: booking.reference,
  };
};

const cancelReservation = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { data } = read(cancelReservationBody, req.body);
  const booking = await release(deps, { channel: CHANNEL, reference: data.reservationReference });
  return { data: {}, reference: booking.reference };
};

const book = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { data } = read(bookBody, req.body);
  const sale = { channel: CHANNEL, reference: data.reservationReference } as const;
  const held = await findSale(deps, sale);
  if (held.externalReference !== data.gygBookingReference) throw new ChannelRefusal('unknown_reservation');
  const booking = await confirm(deps, sale, buyerOf(data));
  return { data: bookedView(booking), product: data.productId, reference: booking.reference };
};

const cancelBooking = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { data } = read(cancelBookingBody, req.body);
  try {
    const booking = await cancel(deps, { channel: CHANNEL, reference: data.bookingReference });
    return { data: {}, reference: booking.reference };
  } catch (error) {
    const unknown = error instanceof ChannelRefusal && error.refusal === 'unknown_reservation';
    throw unknown ? new GygError('INVALID_BOOKING', 'No such booking') : error;
  }
};

/** GetYourGuide switched one of our tours off. The team reads about it in the log. */
const notified = async (_deps: GygDeps, req: Request): Promise<Answer> => {
  const { data } = read(notifyBody, req.body);
  const product = data.productDetails?.productId;
  const code = data.notificationDetails?.errorType ?? data.notificationType;
  return { data: {}, code, ...(product ? { product } : {}) };
};

const details = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const { id, schedule } = await productFor(deps, String(req.params.productId));
  const { maxPartySize: max, childPercent } = schedule;
  const category = (name: string, extra: object) => ({
    category: name,
    minTicketAmount: 0,
    maxTicketAmount: max,
    ...extra,
  });
  const pricingCategories = [
    category('ADULT', { minTicketAmount: 1, bookingCategory: 'STANDARD' }),
    category('CHILD', { bookingCategory: childPercent === 0 ? 'FREE_TICKET_REQUIRED' : 'STANDARD' }),
  ];
  return { data: { pricingCategories }, product: id };
};

const products = async (deps: GygDeps, req: Request): Promise<Answer> => {
  const found = await productsOf(deps, CHANNEL);
  const title = ({ tour, schedule, level }: Product): string => {
    const name = schedule.levels.find((item) => item.id === level)?.en;
    return `${tour.texts.en?.title ?? tour.ref}${name ? ` (${name})` : ''}`;
  };
  const list = found.map((product) => ({ productId: product.id, productTitle: title(product) }));
  return { data: { supplierId: String(req.params.supplierId), products: list } };
};

type Handler = (deps: GygDeps, req: Request) => Promise<Answer>;

/** Checks who is calling, answers in their form, and writes the call down. */
const serve =
  (deps: GygDeps, call: string, handler: Handler): RequestHandler =>
  async (req, res, next) => {
    const began = Date.now();
    const name = { channel: CHANNEL, direction: 'in', call } as const;
    try {
      if (!signedIn(deps.config, req)) throw new GygError('AUTHORIZATION_FAILURE', 'Wrong user name or password');
      const { data, ...facts } = await handler(deps, req);
      res.json({ data });
      writeDown(deps, name, { ok: !facts.code, ms: Date.now() - began, ...facts });
    } catch (error) {
      const known = asGygError(error);
      if (!known) deps.logger.error({ err: error, call }, 'GetYourGuide call failed');
      const { code, message, more } = known ?? new GygError('INTERNAL_SYSTEM_FAILURE', 'Something went wrong');
      if (res.headersSent) return next(error);
      res.json({ errorCode: code, errorMessage: message, ...more });
      writeDown(deps, name, { ok: false, code, ms: Date.now() - began });
    }
  };

/**
 * The calls GetYourGuide makes to a supplier's system, by their Supplier API:
 * https://integrator.getyourguide.com/documentation/overview
 */
export const gygRouter = (deps: GygDeps, limiter: RequestHandler): Router => {
  const router = Router();
  router.use(limiter);
  router.get('/1/get-availabilities', serve(deps, 'get-availabilities', availabilities));
  router.post('/1/reserve', serve(deps, 'reserve', reserve));
  router.post('/1/cancel-reservation', serve(deps, 'cancel-reservation', cancelReservation));
  router.post('/1/book', serve(deps, 'book', book));
  router.post('/1/cancel-booking', serve(deps, 'cancel-booking', cancelBooking));
  router.post('/1/notify', serve(deps, 'notify', notified));
  router.get('/1/products/:productId/pricing-categories', serve(deps, 'pricing-categories', details));
  router.get('/1/suppliers/:supplierId/products', serve(deps, 'products', products));
  return router;
};
