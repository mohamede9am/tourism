'use client';

import { useEffect, useState } from 'react';
import {
  ShopError,
  getCheckoutOptions,
  startCheckout,
  type CheckoutOrder,
  type ProviderId,
  type ProviderOption,
} from '@/lib/booking/api';

/** Refusals that mean the day or its price is no longer what the visitor saw: back to the calendar. */
const STALE = ['sold_out', 'day_closed', 'too_late', 'price_changed', 'extra_gone', 'code_refused'];

/**
 * The ways of paying and the act of paying. Paying books the day, opens the provider's page and sends the browser
 * there; a refusal comes back as a code, with whether the calendar has to be shown again.
 */
export function useCheckout(onStale: () => void) {
  const [providers, setProviders] = useState<readonly ProviderOption[]>([]);
  const [provider, setProvider] = useState<ProviderId | null>(null);
  const [whatsapp, setWhatsapp] = useState(false);
  const [paying, setPaying] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  useEffect(() => {
    getCheckoutOptions()
      .then((found) => {
        setProviders(found.providers);
        setProvider(found.providers[0]?.id ?? null);
        setWhatsapp(found.whatsapp);
      })
      .catch(() => setProviders([]));
  }, []);

  const pay = async (order: Omit<CheckoutOrder, 'provider'>): Promise<void> => {
    if (!provider) return;
    setPaying(true);
    setProblem(null);
    try {
      window.location.assign((await startCheckout({ ...order, provider })).url);
    } catch (error) {
      const code = error instanceof ShopError ? error.code : 'failed';
      setProblem(code);
      setPaying(false);
      if (STALE.includes(code)) onStale();
    }
  };

  return { whatsapp, providers, provider, setProvider, paying, problem, clearProblem: () => setProblem(null), pay };
}
