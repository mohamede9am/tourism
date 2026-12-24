'use client';

import { useQuery } from '@tanstack/react-query';
import { MessageCircle } from 'lucide-react';
import { api } from '@/lib/dashboard/api';
import { dashDictionary } from '@/lib/dashboard/i18n';
import type { Booking } from '@/lib/dashboard/types';
import { formatDay } from '../calendar/dates';
import { useDash } from '../providers';

/** The message is written in the language the visitor booked in, not the one the dashboard is in. */
const messageTo = ({ customerName, itemTitle, date, online }: Booking): string => {
  const theirs = online?.section === 'ar' || online?.section === 'eg' ? 'ar' : 'en';
  return dashDictionary(theirs)
    .unfinished.message.replace('{name}', customerName)
    .replace('{tour}', itemTitle)
    .replace('{date}', formatDay(date, theirs));
};

/** People who reached the payment page and stopped. A person writes to them; nothing is sent by itself. */
export function Unfinished() {
  const { t, locale } = useDash();
  const { data } = useQuery({
    queryKey: ['bookings', 'unfinished'],
    queryFn: () => api<{ items: Booking[] }>('/bookings/unfinished'),
  });
  if (!data || data.items.length === 0) return null;
  return (
    <section className="mb-6 rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">
        {t.unfinished.title} <span className="text-muted">({data.items.length})</span>
      </h2>
      <p className="mt-1 max-w-prose text-sm text-muted">{t.unfinished.hint}</p>
      <ul className="mt-3 divide-y divide-line">
        {data.items.map((booking) => (
          <li key={booking.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
            <span className="min-w-0 flex-1 basis-56">
              <span className="block font-medium">{booking.customerName}</span>
              <span className="block text-muted">
                {booking.itemTitle}، {formatDay(booking.date, locale)}
              </span>
            </span>
            {booking.customerPhone && (
              <a
                href={`https://wa.me/${booking.customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(messageTo(booking))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-line px-3 font-medium hover:bg-ink/5"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t.unfinished.write}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
