import { Router } from 'express';
import type { BookingsRepository } from '../bookings';
import type { ListingsRepository } from '../integrations';
import { handle, notFound, parse } from '../../infra/http';
import { accountOf } from './partner.rules';
import { costInput, isoMonth, payoutInput, rateInput, type PartnerRepository } from './partner.types';

export interface PartnerDeps {
  readonly partner: PartnerRepository;
  readonly bookings: BookingsRepository;
  readonly listings: ListingsRepository;
  readonly now: () => Date;
}

/** A month's trips and payments, and the cost of a trip when it is not the list's. */
const accountRoutes = (router: Router, { partner, bookings, listings }: PartnerDeps): void => {
  router.get(
    '/months/:month',
    handle(async (req, res) => {
      const month = parse(isoMonth, req.params.month);
      // The 31st is past the end of a short month, which does no harm: the days are compared as text.
      const found = await bookings.between(`${month}-01`, `${month}-31`);
      const [rates, costs, payouts, listed] = await Promise.all([
        partner.rates(),
        partner.costs(found.map(({ id }) => id)),
        partner.payouts(month),
        listings.all(),
      ]);
      res.json(accountOf({ month, bookings: found, rates, costs, payouts, listings: listed }));
    }),
  );

  router.put(
    '/costs/:bookingId',
    handle(async (req, res) => {
      const booking = await bookings.findById(String(req.params.bookingId));
      if (!booking) throw notFound('Booking');
      await partner.saveCost({ ...parse(costInput, req.body), bookingId: booking.id });
      res.status(204).end();
    }),
  );

  // Back to the price list.
  router.delete(
    '/costs/:bookingId',
    handle(async (req, res) => {
      await partner.removeCost(String(req.params.bookingId));
      res.status(204).end();
    }),
  );
};

const priceRoutes = (router: Router, { partner }: PartnerDeps): void => {
  router.get(
    '/rates',
    handle(async (_req, res) => {
      res.json({ items: await partner.rates() });
    }),
  );

  router.put(
    '/rates',
    handle(async (req, res) => {
      res.json(await partner.saveRate(parse(rateInput, req.body)));
    }),
  );

  router.delete(
    '/rates/:id',
    handle(async (req, res) => {
      if (!(await partner.removeRate(String(req.params.id)))) throw notFound('Rate');
      res.status(204).end();
    }),
  );
};

const payoutRoutes = (router: Router, { partner, now }: PartnerDeps): void => {
  router.post(
    '/payouts',
    handle(async (req, res) => {
      res.status(201).json(await partner.addPayout(parse(payoutInput, req.body)));
    }),
  );

  router.post(
    '/payouts/:id/void',
    handle(async (req, res) => {
      const payout = await partner.voidPayout(String(req.params.id), now());
      if (!payout) throw notFound('Payout');
      res.json(payout);
    }),
  );
};

/** What the partner charges for each tour, what each month owes them, and what was paid. The owner's alone. */
export const partnerRouter = (deps: PartnerDeps): Router => {
  const router = Router();
  accountRoutes(router, deps);
  priceRoutes(router, deps);
  payoutRoutes(router, deps);
  return router;
};
