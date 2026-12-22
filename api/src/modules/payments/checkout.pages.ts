import type { Booking } from '../bookings';
import type { Tour } from '../catalog';
import { HttpError } from '../../infra/http';
import { PAGE_MINUTES, type CheckoutDeps, type CheckoutRequest } from './checkout.types';
import { usdToEgpMinor } from './fx';
import { createKashierClient } from './kashier.client';
import type { Payment, PaymentDraft } from './payments.types';
import { createStripeClient } from './stripe.client';

/**
 * The customer's own page for a booking. The path is the `booking` route of the site's registry
 * (`packages/seo-core/src/routes.ts`): `/{section}/booking/{reference}`.
 */
export const bookingUrl = (origin: string, booking: Booking, query = ''): string => {
  const section = booking.online?.section ?? 'en';
  const token = encodeURIComponent(booking.online?.accessToken ?? '');
  return `${origin}/${section}/booking/${booking.reference}?t=${token}${query}`;
};

export const titleOf = (tour: Tour, section: string): string => {
  const texts = tour.texts as Record<string, { title: string } | undefined>;
  return (texts[section] ?? Object.values(texts)[0])?.title ?? tour.ref;
};

/** The line under the tour's name on the payment page: the date and who is going. */
const describe = (request: CheckoutRequest): string => {
  const arabic = request.section === 'ar' || request.section === 'eg';
  const date = new Intl.DateTimeFormat(arabic ? 'ar-EG' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${request.date}T00:00:00Z`),
  );
  const people = arabic
    ? `البالغون: ${request.adults}${request.children ? `، الأطفال: ${request.children}` : ''}`
    : `Adults: ${request.adults}${request.children ? `, children: ${request.children}` : ''}`;
  return `${date} · ${people}`;
};

/** What the provider will be asked to charge for a price in US cents. Only Kashier in pounds converts. */
export const chargeFor = (
  deps: CheckoutDeps,
  request: CheckoutRequest,
  totalMinor: number,
): Omit<PaymentDraft, 'bookingId' | 'bookingReference'> => {
  const kashier = deps.config.kashier;
  if (request.provider === 'kashier' && kashier?.currency === 'EGP' && kashier.egpPerUsdMicro) {
    return {
      provider: 'kashier',
      amountMinor: totalMinor,
      chargeMinor: usdToEgpMinor(totalMinor, kashier.egpPerUsdMicro),
      chargeCurrency: 'EGP',
      rateMicro: kashier.egpPerUsdMicro,
    };
  }
  return { provider: request.provider, amountMinor: totalMinor, chargeMinor: totalMinor, chargeCurrency: 'USD' };
};

export interface PageOrder {
  readonly payment: Payment;
  readonly booking: Booking;
  readonly request: CheckoutRequest;
  readonly title: string;
}

interface OpenedPage {
  readonly providerRef: string;
  readonly url: string;
}

const expiry = (deps: CheckoutDeps): Date => new Date(deps.now().getTime() + PAGE_MINUTES * 60_000);
const language = (section: string): 'ar' | 'en' => (section === 'ar' || section === 'eg' ? 'ar' : 'en');

const openStripe = async (deps: CheckoutDeps, order: PageOrder): Promise<OpenedPage> => {
  const keys = deps.config.stripe;
  if (!keys) throw new HttpError(409, 'provider_unavailable', 'Card payment is not set up');
  const { payment, booking, request, title } = order;
  const session = await createStripeClient(keys.secretKey, deps.http).createCheckoutSession({
    paymentId: payment.id,
    reference: booking.reference,
    title,
    description: describe(request),
    amountMinor: payment.chargeMinor,
    successUrl: bookingUrl(deps.config.webOrigin, booking),
    cancelUrl: bookingUrl(deps.config.webOrigin, booking, '&cancelled=1'),
    locale: language(request.section),
    email: request.email,
    expiresAt: expiry(deps),
  });
  return { providerRef: session.sessionId, url: session.url };
};

const openKashier = async (deps: CheckoutDeps, order: PageOrder): Promise<OpenedPage> => {
  const keys = deps.config.kashier;
  if (!keys) throw new HttpError(409, 'provider_unavailable', 'Kashier is not set up');
  const { payment, booking, request, title } = order;
  const session = await createKashierClient(keys, deps.http).createSession({
    merchantId: keys.merchantId,
    paymentId: payment.id,
    reference: booking.reference,
    amountMinor: payment.chargeMinor,
    currency: payment.chargeCurrency,
    description: `${booking.reference} ${title} · ${describe(request)}`,
    redirectUrl: bookingUrl(deps.config.webOrigin, booking),
    webhookUrl: `${deps.config.apiPublicUrl}/api/webhooks/kashier`,
    language: language(request.section),
    email: request.email,
    expireAt: expiry(deps),
  });
  return { providerRef: session.sessionId, url: session.sessionUrl };
};

/** Opens the provider's payment page for a payment. One entry per provider; nothing else knows their APIs. */
export const openPage = (deps: CheckoutDeps, order: PageOrder): Promise<OpenedPage> =>
  order.payment.provider === 'stripe' ? openStripe(deps, order) : openKashier(deps, order);
