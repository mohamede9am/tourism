'use client';

import { useEffect, useState } from 'react';
import { ShopError, getBooking, type BookingView } from '@/lib/booking/api';
import { bookingCopy, localeOf } from '@/lib/booking/copy';
import { ReviewForm } from './review-form';
import { Voucher } from './voucher';

interface BookingStatusProps {
  readonly section: string;
  readonly reference: string;
  readonly whatsappNumber: string;
  /** Each tour's own page and its name in the page's language, by its reference. */
  readonly tours: Readonly<Record<string, { readonly path: string; readonly title: string }>>;
  readonly toursPath: string;
}

const POLL_MS = 3000;
/** How long the page keeps asking before it says the payment has not arrived. */
const PATIENCE_MS = 90_000;

const BOX = 'rounded-2xl border border-line bg-paper p-6 sm:p-8';
const HONOURED: readonly string[] = ['confirmed', 'completed'];

const isGone = (error: Error): boolean =>
  error instanceof ShopError && (error.code === 'not_found' || error.code === 'invalid_input');

/** Sent to pay and not yet heard from: the one state worth asking about again. */
const isWaiting = (booking: BookingView): boolean => booking.status === 'pending' && booking.paymentStatus === 'unpaid';

/** The booking keeps the name its tour was sold under; the page says it in the reader's language when it can. */
const named = (booking: BookingView, tours: BookingStatusProps['tours']): BookingView => ({
  ...booking,
  title: tours[booking.tourRef]?.title ?? booking.title,
});

const backTo = (booking: BookingView, tours: BookingStatusProps['tours']): string | undefined =>
  tours[booking.tourRef]?.path;

type Loaded = { booking: BookingView | null; missing: boolean; address: string; abandoned: boolean; token: string };

/**
 * The traveller's own page for a booking. It reads the secret half of the link from the address, asks for the
 * booking, and while the payment is still on its way asks again every few seconds: the customer often gets here a
 * moment before the payment company's own message does.
 */
export function BookingStatus({ section, reference, whatsappNumber, tours, toursPath }: BookingStatusProps) {
  const copy = bookingCopy(section);
  const v = copy.voucher;
  const [state, setState] = useState<Loaded>({
    booking: null,
    missing: false,
    address: '',
    abandoned: false,
    token: '',
  });
  const [patient, setPatient] = useState(true);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get('t') ?? '';
    const abandoned = query.get('cancelled') === '1';
    const address = `${window.location.origin}${window.location.pathname}?t=${encodeURIComponent(token)}`;
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let current = true;

    const again = (delay: number) => {
      timer = setTimeout(() => void ask(), delay);
    };
    const ask = async (): Promise<void> => {
      const found = await getBooking(reference, token).catch((error: unknown) => error);
      if (!current) return;
      if (found instanceof Error) {
        // A wrong link ends here; anything else is a hiccup worth another try.
        if (isGone(found)) setState({ booking: null, missing: true, address, abandoned, token });
        else again(POLL_MS * 2);
        return;
      }
      const booking = found as BookingView;
      setState({ booking, missing: false, address, abandoned, token });
      if (!isWaiting(booking) || abandoned) return;
      if (Date.now() - started < PATIENCE_MS) again(POLL_MS);
      else setPatient(false);
    };
    void ask();
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [reference]);

  const { booking } = state;
  if (state.missing) return <p className={BOX}>{v.notFound}</p>;
  if (!booking) {
    return (
      <p className={BOX} role="status">
        {v.loading}
      </p>
    );
  }
  if (HONOURED.includes(booking.status)) {
    return (
      <>
        <Voucher
          booking={named(booking, tours)}
          copy={copy}
          locale={localeOf(section)}
          address={state.address}
          whatsappNumber={whatsappNumber}
        />
        {booking.reviewable && <ReviewForm copy={copy} reference={reference} token={state.token} />}
      </>
    );
  }
  const unpaid = booking.status === 'cancelled' ? v.gone : state.abandoned ? v.notPaid : null;
  if (unpaid) {
    return (
      <div className={BOX}>
        <p>{unpaid}</p>
        <a
          href={backTo(booking, tours) ?? toursPath}
          className="mt-4 inline-block rounded-full bg-accent px-5 py-3 font-medium text-paper"
        >
          {v.bookAgain}
        </a>
      </div>
    );
  }
  return (
    <p className={BOX} role="status">
      {patient ? v.checking : v.waiting}
    </p>
  );
}
