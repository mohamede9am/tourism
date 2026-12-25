'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/lib/dashboard/api';
import type { MonthAccount, PartnerRate, PayoutBody, RateBody } from '@/lib/dashboard/partner/types';
import { useDash } from '../providers';
import { toastError } from '../ui/error-toast';

export const useMonth = (month: string) =>
  useQuery({
    queryKey: ['partner', 'month', month],
    queryFn: () => api<MonthAccount>(`/partner/months/${month}`),
  });

export const useRates = () =>
  useQuery({ queryKey: ['partner', 'rates'], queryFn: () => api<{ items: PartnerRate[] }>('/partner/rates') });

type Change =
  | { readonly what: 'rate'; readonly body: RateBody }
  | { readonly what: 'removeRate'; readonly id: string }
  | { readonly what: 'cost'; readonly bookingId: string; readonly body: { netMinor: number; note: string } }
  | { readonly what: 'removeCost'; readonly bookingId: string }
  | { readonly what: 'payout'; readonly body: PayoutBody }
  | { readonly what: 'void'; readonly id: string };

const send = (change: Change): Promise<unknown> => {
  switch (change.what) {
    case 'rate':
      return api('/partner/rates', { method: 'PUT', body: change.body });
    case 'removeRate':
      return api(`/partner/rates/${change.id}`, { method: 'DELETE' });
    case 'cost':
      return api(`/partner/costs/${change.bookingId}`, { method: 'PUT', body: change.body });
    case 'removeCost':
      return api(`/partner/costs/${change.bookingId}`, { method: 'DELETE' });
    case 'payout':
      return api('/partner/payouts', { method: 'POST', body: change.body });
    case 'void':
      return api(`/partner/payouts/${change.id}/void`, { method: 'POST' });
  }
};

/** Any change to the account. Prices, trips and payments move each other's totals, so all of it is read again. */
export const usePartnerChange = (onSaved: () => void) => {
  const { t } = useDash();
  const client = useQueryClient();
  return useMutation({
    mutationFn: send,
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['partner'] });
      toast.success(t.common.saved);
      onSaved();
    },
    onError: (error) => toastError(error, t.partner.errors, t.common.failed),
  });
};
