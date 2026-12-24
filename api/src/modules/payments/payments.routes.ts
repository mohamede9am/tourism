import express, { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { HttpError, handle, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { startCheckout } from './checkout.service';
import { checkoutBody, quoteBody, type CheckoutDeps } from './checkout.types';
import { kashierEvents } from './kashier.events';
import { verifyKashierSignature } from './kashier.signature';
import { stripeIsLive, usableProviders, type ProviderStatus } from './payments.config';
import { applyPaymentEvent, viewBooking } from './payments.service';
import { PaymentEventError, type PaymentsRepository } from './payments.types';
import { PaymentProviderError } from './provider-http';
import { quote } from './quote';
import { createStripeClient } from './stripe.client';
import { stripeEvents } from './stripe.events';
import { verifyStripeSignature } from './stripe.signature';

const reference = z.string().regex(/^[A-Z0-9-]{4,32}$/);
const token = z.string().min(8).max(100);

/** The visitor's side: which ways of paying exist, book and pay, and read one's own booking back. */
export const publicCheckoutRouter = (deps: CheckoutDeps, limiter: RequestHandler): Router => {
  const router = Router();

  router.get(
    '/checkout/providers',
    handle(async (_req, res) => {
      const kashierInPounds = deps.config.kashier?.currency === 'EGP';
      res.set('Cache-Control', 'no-store').json({
        whatsapp: await deps.writesOnWhatsapp(),
        providers: usableProviders(deps.config).map((id) => ({
          id,
          chargeCurrency: id === 'kashier' && kashierInPounds ? 'EGP' : 'USD',
        })),
      });
    }),
  );

  router.post(
    '/checkout/quote',
    limiter,
    handle(async (req, res) => {
      res.json((await quote(deps, parse(quoteBody, req.body))).price);
    }),
  );

  router.post(
    '/checkout',
    limiter,
    handle(async (req, res) => {
      res.status(201).json(await startCheckout(deps, parse(checkoutBody, req.body)));
    }),
  );

  router.get(
    '/bookings/:reference',
    limiter,
    handle(async (req, res) => {
      const view = await viewBooking(deps, parse(reference, req.params.reference), parse(token, req.query.t));
      // A wrong secret answers exactly as a missing booking does, so the link cannot be used to probe references.
      if (!view) throw new HttpError(404, 'not_found', 'Booking not found');
      res.set('Cache-Control', 'no-store').json(view);
    }),
  );

  return router;
};

/** A provider must hear an error it will retry on, and nothing about why. */
const answer = async (work: () => Promise<string>, deps: CheckoutDeps, provider: string): Promise<void> => {
  try {
    deps.logger.info({ provider, outcome: await work() }, 'Payment webhook applied');
  } catch (error) {
    if (error instanceof PaymentEventError) throw new HttpError(400, 'unreadable_event', 'The event could not be read');
    if (error instanceof PaymentProviderError) throw new HttpError(503, 'provider_unavailable', 'Try again');
    throw error;
  }
};

/**
 * Where the providers report payments. The signature is checked on the raw body before anything is read from it,
 * and applying an event is safe to repeat, so a provider that sends one twice changes nothing the second time.
 */
export const paymentWebhooksRouter = (deps: CheckoutDeps): Router => {
  const router = Router();
  router.use(express.raw({ type: () => true, limit: '256kb' }));

  router.post(
    '/stripe',
    handle(async (req, res) => {
      const keys = deps.config.stripe;
      const raw: unknown = req.body;
      const check = { secret: keys?.webhookSecret ?? '', nowSeconds: Math.floor(deps.now().getTime() / 1000) };
      if (!keys || !Buffer.isBuffer(raw) || !verifyStripeSignature(raw, req.get('stripe-signature'), check)) {
        throw new HttpError(400, 'bad_signature', 'The signature does not match');
      }
      const client = createStripeClient(keys.secretKey, deps.http);
      const stripe = { getCheckoutSession: client.getCheckoutSession, liveMode: stripeIsLive(keys) };
      await answer(
        async () => applyPaymentEvent(deps, await stripeEvents(raw.toString('utf8'), stripe)),
        deps,
        'stripe',
      );
      res.json({ received: true });
    }),
  );

  router.post(
    '/kashier',
    handle(async (req, res) => {
      const keys = deps.config.kashier;
      const raw: unknown = req.body;
      const body = Buffer.isBuffer(raw) ? raw.toString('utf8') : '';
      let json: unknown = null;
      try {
        json = JSON.parse(body) as unknown;
      } catch {
        json = null;
      }
      if (!keys || !verifyKashierSignature(json, req.get('x-kashier-signature'), keys.apiKey)) {
        throw new HttpError(400, 'bad_signature', 'The signature does not match');
      }
      await answer(async () => applyPaymentEvent(deps, kashierEvents(body)), deps, 'kashier');
      res.json({ received: true });
    }),
  );

  return router;
};

/** The team's side: the payments as they stand, and whether each provider is ready. Never a key. */
export const paymentsRouter = (payments: PaymentsRepository, statuses: readonly ProviderStatus[]): Router => {
  const router = Router();
  router.get('/providers', (_req, res) => {
    res.json({ providers: statuses });
  });
  router.get(
    '/',
    handle(async (req, res) => {
      res.json(await payments.list(parse(pageQuery, req.query)));
    }),
  );
  return router;
};
