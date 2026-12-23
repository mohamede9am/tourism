'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { BookingPanelProps } from './panel';

// The calendar and the forms are fetched when the visitor asks to book, so a tour page stays light to open.
const BookingPanel = dynamic(() => import('./panel').then((module) => module.BookingPanel), { ssr: false });

type BookOnlineProps = Omit<BookingPanelProps, 'onClose'> & { readonly label: string };

/** The button that opens booking. A client component because opening is state; the rest loads on demand. */
export function BookOnline({ label, ...panel }: BookOnlineProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        id="book-online"
        onClick={() => setOpen(true)}
        className="mt-4 w-full rounded-full bg-accent px-5 py-3 font-medium text-paper"
      >
        {label}
      </button>
      {open && <BookingPanel {...panel} onClose={() => setOpen(false)} />}
    </>
  );
}
