import { Router } from 'express';
import type { BookingsRepository } from '../bookings';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { CodeTaken, couponChange, couponCode, couponInput, type CouponsRepository } from './coupons.types';

/** The team's side: make a code for a partner or a campaign, and see what each one brought. */
export const couponsRouter = (coupons: CouponsRepository, bookings: BookingsRepository): Router => {
  const router = Router();

  router.get(
    '/',
    handle(async (_req, res) => {
      const [items, results] = await Promise.all([coupons.list(), bookings.byCode()]);
      const none = { bookings: 0, guests: 0, totalMinor: 0, discountMinor: 0 };
      res.json({ items: items.map((item) => ({ ...item, results: results.get(item.code) ?? none })) });
    }),
  );

  router.post(
    '/',
    handle(async (req, res) => {
      const input = parse(couponInput, req.body);
      try {
        res.status(201).json(await coupons.create(input));
      } catch (error) {
        if (error instanceof CodeTaken) throw new HttpError(409, 'code_taken', 'This code exists already');
        throw error;
      }
    }),
  );

  router.put(
    '/:code',
    handle(async (req, res) => {
      const coupon = await coupons.replace(parse(couponCode, req.params.code), parse(couponChange, req.body));
      if (!coupon) throw notFound('Coupon');
      res.json(coupon);
    }),
  );

  return router;
};
