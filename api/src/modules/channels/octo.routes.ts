import { randomUUID } from 'node:crypto';
import { Router, type Request, type RequestHandler } from 'express';
import { z, type ZodTypeAny } from 'zod';
import { cairoClock, cairoMoment, dayDiff, daysFrom } from '../../infra/days';
import { totalFor } from '../availability';
import { isoDay, type Booking } from '../bookings';
import type { Channel } from '../integrations';
import { writeDown, type CallFacts, type ChannelDeps } from './call-log';
import { productIdOf, productsOf, slotsOf, type Product } from './calendar';
import { sameSecret, type ChannelsConfig } from './channels.config';
import { ChannelRefusal, sourceOf } from './channels.types';
import {
  ONLY_OPTION,
  OctoError,
  availabilityView,
  bookingView,
  calendarView,
  octoRefusal,
  partyOfUnits,
  productView,
  type Priced,
} from './octo.shape';
import { HOLD_MINUTES, cancel, confirm, hold, release } from './reservations';

export type OctoDeps = ChannelDeps & { readonly config: ChannelsConfig };

const MAX_DAYS = 400;
const id = z.string().min(1).max(120);
const text = z.string().max(2000);
const units = z.array(z.object({ id, quantity: z.number().int().min(0).max(100) })).max(10);
const availabilityBody = z.object({
  productId: id,
  optionId: id,
  localDateStart: isoDay.optional(),
  localDateEnd: isoDay.optional(),
  availabilityIds: z.array(id).max(100).optional(),
  units: units.optional(),
});
const reserveBody = z.object({
  uuid: z.string().min(8).max(80).optional(),
  productId: id,
  optionId: id,
  availabilityId: id,
  expirationMinutes: z.number().int().min(1).optional(),
  unitItems: z
    .array(z.object({ unitId: id }))
    .min(1)
    .max(60),
});
const contact = z.object({
  fullName: text.nullish(),
  firstName: text.nullish(),
  lastName: text.nullish(),
  emailAddress: text.nullish(),
  phoneNumber: text.nullish(),
  locales: z.array(z.string().max(20)).nullish(),
  notes: text.nullish(),
});
const confirmBody = z.object({ contact, notes: text.nullish(), resellerReference: z.string().max(120).nullish() });
const extendBody = z.object({ expirationMinutes: z.number().int().min(1).max(HOLD_MINUTES).default(HOLD_MINUTES) });

const read = <S extends ZodTypeAny>(schema: S, input: unknown): z.infer<S> => {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const [issue] = result.error.issues;
  throw new OctoError('BAD_REQUEST', `${issue?.path.join('.') || 'body'}: ${issue?.message ?? 'not valid'}`);
};

/** Who is calling and what they may see: a key opens one platform's tours and that platform's bookings only. */
interface Caller {
  readonly deps: OctoDeps;
  readonly channel: Channel;
}

const channelOf = ({ octo }: ChannelsConfig, req: Request): Channel => {
  const [scheme = '', key = ''] = (req.headers.authorization ?? '').split(' ');
  const found = scheme.toLowerCase() === 'bearer' ? octo.find((item) => sameSecret(key, item.key)) : undefined;
  if (!found) throw new OctoError('UNAUTHORIZED', 'Wrong or missing key', 401);
  return found.channel;
};

const productFor = async ({ deps, channel }: Caller, tour: string, option: string): Promise<Product> => {
  const all = (await productsOf(deps, channel)).filter((product) => product.tour.ref === tour);
  if (all.length === 0) throw new ChannelRefusal('unknown_product');
  const product = all.find(({ level }) => (level ?? ONLY_OPTION) === option);
  if (!product) throw new OctoError('INVALID_OPTION_ID', 'No such option');
  return product;
};

interface Answer extends CallFacts {
  readonly body: unknown;
}
type Handler = (caller: Caller, req: Request) => Promise<Answer>;

const supplier: Handler = async () => ({
  body: { id: 'tours', name: 'Private tours in Cairo', endpoint: null, contact: null },
});

const grouped = (products: readonly Product[]): Product[][] => [
  ...products
    .reduce((map, product) => {
      const { ref } = product.tour;
      return map.set(ref, [...(map.get(ref) ?? []), product]);
    }, new Map<string, Product[]>())
    .values(),
];

const products: Handler = async ({ deps, channel }) => ({
  body: grouped(await productsOf(deps, channel)).map(productView),
});

const oneProduct: Handler = async ({ deps, channel }, req) => {
  const wanted = String(req.params.id);
  const levels = (await productsOf(deps, channel)).filter(({ tour }) => tour.ref === wanted);
  if (levels.length === 0) throw new ChannelRefusal('unknown_product');
  return { body: productView(levels), product: wanted };
};

/** The days asked for, with the party's price when the caller said who is coming. */
const priced = async (caller: Caller, req: Request): Promise<{ list: Priced[]; product: string }> => {
  const asked = read(availabilityBody, req.body);
  const product = await productFor(caller, asked.productId, asked.optionId);
  const named = asked.availabilityIds?.map((moment) => dayOf(moment));
  const [start = asked.localDateStart, end = asked.localDateEnd] = named?.length
    ? [[...named].sort()[0], [...named].sort().at(-1)]
    : [];
  if (!start || !end) throw new OctoError('BAD_REQUEST', 'Send localDateStart and localDateEnd');
  const count = Math.min(Math.max(dayDiff(start, end) + 1, 0), MAX_DAYS);
  const slots = await slotsOf(caller.deps, product, daysFrom(start, count));
  const party = asked.units ? partyOfUnits(asked.units) : null;
  const total = (date: string) =>
    party && party.adults > 0
      ? (totalFor(product.schedule, { ...party, level: product.level }, date) ?? undefined)
      : undefined;
  const list = slots
    .filter(({ date }) => !named?.length || named.includes(date))
    .map((slot) => ({ product, slot, totalMinor: total(slot.date) }));
  return { list, product: product.id };
};

const dayOf = (moment: string): string => {
  if (Number.isNaN(Date.parse(moment))) throw new OctoError('INVALID_AVAILABILITY_ID', 'No such availability');
  return cairoClock(new Date(moment)).day;
};

const availability: Handler = async (caller, req) => {
  const { list, product } = await priced(caller, req);
  // Closed days are left out here; the calendar call is the one that shows every day.
  return { body: list.filter(({ slot }) => slot.places > 0).map(availabilityView), product };
};

const calendar: Handler = async (caller, req) => {
  const { list, product } = await priced(caller, req);
  return { body: list.map(calendarView), product };
};

const viewOf = async ({ deps }: Caller, booking: Booking): Promise<Answer> => {
  const schedule = await deps.schedules.get(booking.itemRef);
  const slot = schedule ? { startsAt: cairoMoment(booking.date, schedule.startTime) } : null;
  return { body: bookingView({ booking, slot, now: deps.now() }), reference: booking.reference };
};

const reserve: Handler = async (caller, req) => {
  const asked = read(reserveBody, req.body);
  const product = await productFor(caller, asked.productId, asked.optionId);
  // The caller's own number makes asking twice safe, also after the booking was paid for.
  const before = asked.uuid ? await caller.deps.bookings.findByExternal(sourceOf(caller.channel), asked.uuid) : null;
  if (before?.status === 'confirmed') return viewOf(caller, before);
  const party = partyOfUnits(asked.unitItems.map(({ unitId }) => ({ id: unitId, quantity: 1 })));
  const booking = await hold(caller.deps, {
    channel: caller.channel,
    product,
    date: dayOf(asked.availabilityId),
    party,
    external: asked.uuid ?? randomUUID(),
    minutes: Math.min(asked.expirationMinutes ?? HOLD_MINUTES, HOLD_MINUTES),
  });
  return { ...(await viewOf(caller, booking)), product: productIdOf(product.tour.ref, product.level) };
};

const mine = async ({ deps, channel }: Caller, req: Request): Promise<Booking> => {
  const booking = await deps.bookings.findByExternal(sourceOf(channel), String(req.params.uuid));
  if (!booking?.channel) throw new ChannelRefusal('unknown_reservation');
  return booking;
};

const getOne: Handler = async (caller, req) => viewOf(caller, await mine(caller, req));

const confirmOne: Handler = async (caller, req) => {
  const { contact: who, notes, resellerReference } = read(confirmBody, req.body);
  const { reference } = await mine(caller, req);
  const booking = await confirm(
    caller.deps,
    { channel: caller.channel, reference },
    {
      name: who.fullName ?? [who.firstName, who.lastName].filter(Boolean).join(' '),
      email: who.emailAddress ?? undefined,
      phone: who.phoneNumber ?? undefined,
      language: who.locales?.[0],
      notes: [notes ?? '', who.notes ?? '', resellerReference ? `Platform number: ${resellerReference}` : ''],
    },
  );
  return viewOf(caller, booking);
};

const extendOne: Handler = async (caller, req) => {
  const { expirationMinutes } = read(extendBody, req.body ?? {});
  const booking = await mine(caller, req);
  const now = caller.deps.now().getTime();
  if (booking.status !== 'pending' || Date.parse(booking.channel?.holdExpiresAt ?? '') <= now) {
    throw new ChannelRefusal('unknown_reservation');
  }
  const holdExpiresAt = new Date(now + expirationMinutes * 60_000).toISOString();
  return viewOf(caller, (await caller.deps.bookings.settle(booking.id, { channel: { holdExpiresAt } })) ?? booking);
};

const cancelOne: Handler = async (caller, req) => {
  const booking = await mine(caller, req);
  const sale = { channel: caller.channel, reference: booking.reference };
  // Cancelling twice is the same as once.
  if (booking.status === 'cancelled') return viewOf(caller, booking);
  return viewOf(caller, await (booking.status === 'pending' ? release : cancel)(caller.deps, sale));
};

const asOctoError = (error: unknown): OctoError | null => {
  if (error instanceof OctoError) return error;
  return error instanceof ChannelRefusal ? octoRefusal(error.refusal) : null;
};

const serve =
  (deps: OctoDeps, call: string, handler: Handler): RequestHandler =>
  async (req, res, next) => {
    const began = Date.now();
    let channel: Channel | null = null;
    // A caller with no key belongs to no platform, so there is nothing to write it under.
    const note = (result: CallFacts & { ok: boolean }) => {
      if (channel) writeDown(deps, { channel, direction: 'in', call }, { ms: Date.now() - began, ...result });
    };
    try {
      channel = channelOf(deps.config, req);
      const { body, ...facts } = await handler({ deps, channel }, req);
      res.set('Octo-Capabilities', 'octo/pricing').json(body);
      note({ ok: true, ...facts });
    } catch (error) {
      if (res.headersSent) return next(error);
      const known = asOctoError(error);
      if (!known) deps.logger.error({ err: error, call }, 'OCTO call failed');
      const { code, message, status } = known ?? new OctoError('INTERNAL_SERVER_ERROR', 'Something went wrong', 500);
      res.status(status).json({ error: code, errorMessage: message });
      note({ ok: false, code });
    }
  };

/**
 * Our calendar over OCTO, the open standard booking systems and resellers speak: https://docs.octo.travel
 * One implementation serves every platform, or channel manager, that speaks it.
 */
export const octoRouter = (deps: OctoDeps, limiter: RequestHandler): Router => {
  const router = Router();
  router.use(limiter);
  router.get('/supplier', serve(deps, 'supplier', supplier));
  router.get('/products', serve(deps, 'products', products));
  router.get('/products/:id', serve(deps, 'product', oneProduct));
  router.post('/availability/calendar', serve(deps, 'calendar', calendar));
  router.post('/availability', serve(deps, 'availability', availability));
  router.post('/bookings', serve(deps, 'reserve', reserve));
  router.get('/bookings/:uuid', serve(deps, 'booking', getOne));
  router.post('/bookings/:uuid/confirm', serve(deps, 'confirm', confirmOne));
  router.post('/bookings/:uuid/extend', serve(deps, 'extend', extendOne));
  router.post('/bookings/:uuid/cancel', serve(deps, 'cancel', cancelOne));
  router.delete('/bookings/:uuid', serve(deps, 'cancel', cancelOne));
  return router;
};
