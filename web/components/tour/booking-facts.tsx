import type { SectionCode } from '@siyaha/seo-core';
import { dictionary } from '@/lib/i18n';

/**
 * What happens when you book, said plainly next to the button. Every line describes how the site itself works, so
 * none of them is a promise somebody has to remember to keep: the total is quoted by the server, the card page
 * belongs to the payment company, and the voucher is drawn from the paid booking.
 */
export function BookingFacts({ section, online }: { section: SectionCode; online: boolean }) {
  const t = dictionary(section);
  const facts = online ? t.bookingFactsOnline : t.bookingFactsChat;
  return (
    <section className="mt-6 border-t border-line pt-5">
      <h2 className="text-sm font-semibold">{t.bookingFactsTitle}</h2>
      <ul className="mt-3 space-y-2.5 text-sm text-muted">
        {facts.map((fact) => (
          <li key={fact} className="flex gap-2.5">
            <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true">
              <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>{fact}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
