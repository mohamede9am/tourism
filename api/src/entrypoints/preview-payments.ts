import type { ProviderHttpDeps } from '../modules/payments';

/**
 * A pretend Stripe for the in-memory preview, so the whole booking flow can be walked on a machine with no keys:
 * every payment page counts as paid the moment it is opened. It is loaded by `dev-memory.ts` alone, and only when
 * PREVIEW_PAYMENTS=1; the real entry point never imports this file. No money and no real provider is involved.
 */
export const PREVIEW_ENV = { STRIPE_SECRET_KEY: 'sk_test_preview', STRIPE_WEBHOOK_SECRET: 'whsec_preview' };

const json = (body: unknown): Response => new Response(JSON.stringify(body), { status: 200 });

export const previewProviderHttp = (): ProviderHttpDeps => {
  const sessions = new Map<string, Record<string, unknown>>();
  return {
    fetch: async (url, init) => {
      if (url.endsWith('/checkout/sessions')) {
        const form = new URLSearchParams(String(init.body));
        const id = `cs_test_preview${sessions.size + 1}`;
        sessions.set(id, {
          id,
          url: `https://checkout.stripe.com/c/pay/${id}`,
          mode: 'payment',
          payment_status: 'paid',
          client_reference_id: form.get('client_reference_id'),
          amount_total: Number(form.get('line_items[0][price_data][unit_amount]')),
          currency: 'usd',
          payment_intent: `pi_preview${sessions.size + 1}`,
        });
        return json(sessions.get(id));
      }
      return json(sessions.get(url.split('/').pop() ?? '') ?? {});
    },
  };
};
