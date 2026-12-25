'use client';

import { encode } from 'uqr';
import type { BookingView } from '@/lib/booking/api';
import type { BookingCopy } from '@/lib/booking/copy';
import { formatDay, formatUsd } from '@/lib/booking/dates';
import { nameOf } from '@/lib/booking/words';
import { PriceLines } from './summary';

/** The voucher's own address as a QR code, drawn as one path so it prints sharp at any size. */
function QrCode({ text, label }: { text: string; label: string }) {
  const { data, size } = encode(text, { border: 2 });
  const path = data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className="h-32 w-32 rounded bg-white">
      <path d={path} fill="#000" />
    </svg>
  );
}

/** An all-day calendar entry for the trip, as a file any calendar opens. */
const calendarFile = (booking: BookingView, note: string): string => {
  const day = booking.date.replace(/-/g, '');
  const next = new Date(Date.parse(`${booking.date}T00:00:00Z`) + 86_400_000)
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, '');
  const clean = (text: string) => text.replace(/[\\;,]/g, (char) => `\\${char}`).replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//tour booking//EN',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@booking`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:${clean(booking.title)}`,
    `DESCRIPTION:${clean(note)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
};

const download = (name: string, content: string): void => {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/calendar' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  link.click();
  URL.revokeObjectURL(url);
};

interface VoucherProps {
  readonly booking: BookingView;
  readonly copy: BookingCopy;
  readonly locale: string;
  /** This page's own address, for the QR code. */
  readonly address: string;
  /** Digits only; empty when no number is set. */
  readonly whatsappNumber: string;
}

/** A confirmed booking as the traveller keeps it: what, when, who, the reference, and how to reach the team. */
export function Voucher({ booking, copy, locale, address, whatsappNumber }: VoucherProps) {
  const v = copy.voucher;
  const start = booking.startTime ? `${booking.startTime} ${v.cairoTime}` : '';
  const people = [
    `${booking.adults} ${v.adults}`,
    ...(booking.children ? [`${booking.children} ${v.children}`] : []),
  ].join(' · ');
  const language = booking.guideLanguage
    ? (new Intl.DisplayNames([locale], { type: 'language' }).of(booking.guideLanguage) ?? booking.guideLanguage)
    : '';
  const rows: readonly (readonly [string, string])[] = [
    [v.tour, booking.level ? `${booking.title} · ${nameOf(booking.level, locale)}` : booking.title],
    [v.date, formatDay(booking.date, locale)],
    [v.start, start],
    [v.travellers, people],
    [v.leadName, booking.name],
    [v.guide, language],
    [v.pickup, booking.pickup ?? ''],
    [
      booking.paymentStatus === 'refunded' ? v.refunded : v.paid,
      booking.totalMinor ? formatUsd(booking.totalMinor) : '',
    ],
  ];
  const message = encodeURIComponent(`${v.whatsappText} ${booking.reference}`);
  const button = 'rounded-md border border-line bg-paper px-4 py-2.5 text-sm font-medium';

  return (
    <article className="rounded-2xl border border-line bg-paper p-6 print:border-0 sm:p-8">
      <p className="flex items-center gap-3 text-2xl font-semibold">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-paper" aria-hidden="true">
          ✓
        </span>
        {v.confirmed}
      </p>
      <p className="mt-2 text-muted">{v.confirmedNote}</p>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-sm text-muted">{v.reference}</p>
          <p className="text-3xl font-semibold tracking-wide" dir="ltr">
            {booking.reference}
          </p>
        </div>
        <figure>
          <QrCode text={address} label={v.scan} />
          <figcaption className="mt-1 max-w-32 text-xs text-muted">{v.scan}</figcaption>
        </figure>
      </div>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 py-3">
              <dt className="text-muted">{label}</dt>
              <dd className="text-end font-medium">{value}</dd>
            </div>
          ))}
      </dl>
      <PriceLines
        copy={copy}
        locale={locale}
        quote={{ extras: booking.extras, discountMinor: booking.discountMinor }}
      />

      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button
          type="button"
          className={button}
          onClick={() =>
            download(
              `${booking.reference}.ics`,
              calendarFile(booking, `${v.reference}: ${booking.reference}. ${start}`),
            )
          }
        >
          {v.addToCalendar}
        </button>
        <button type="button" className={button} onClick={() => window.print()}>
          {v.print}
        </button>
        {whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            target="_blank"
            rel="noopener nofollow"
            className="rounded-md bg-whatsapp px-4 py-2.5 text-sm font-medium text-paper"
          >
            {v.whatsapp}
          </a>
        )}
      </div>
    </article>
  );
}
