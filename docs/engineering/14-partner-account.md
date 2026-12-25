# The account with the partner

The customer pays us in full when booking; the partner runs the trip and is paid their net price (owner, 2026-12-25).
`api/src/modules/partner` works out what is owed, and `/dashboard/partner` shows it. Only an owner may open either.

## How a trip's cost is found

1. A cost written for that booking by hand, if there is one. It covers a discount, an extra stop, or a fee for a late
   cancellation, and is the only way a cancelled booking appears on the account.
2. Otherwise the price list: the entry for the booking's `itemRef` with the latest `startsOn` that is not after the
   day of the trip, and in it the first step that covers the party.
3. Otherwise nothing. The trip is shown as missing a price and counted in `incomplete`. It is never treated as free.

A level or an extra the customer bought adds what the partner charges for it (`addOns` on the price entry). When that
was never entered the cost is missing, not zero.

A new price is a new entry with its own first day, so a trip that went out under the old price keeps it. A child is
charged `childPercent` of an adult, and only a booking that came by itself, from the site or a platform, says who is a child.

## The month

- A trip belongs to the month it starts in. Confirmed and completed bookings count.
- `dueMinor` is the cost of the month's trips less the payments recorded for that month. Below zero means overpaid.
- `leftMinor` is sold less cost and the platform's commission, for trips where all are known. Online payment fees are
  not taken off.
- "Where the profit came from" adds the trips up by tour, level or source, and "What each price leaves" shows the
  margin of every price before anyone books (`web/lib/dashboard/partner/profit.ts`).
- A payment is never deleted. A wrong one is crossed out and stays in the list. Notes on it must not hold an account
  number, and the form says so.
- The file for the partner (`web/lib/dashboard/partner/statement.ts`) holds dates, references, people and cost. It
  leaves out the selling price, what is left for us and the customer's name; `web/test/partner.test.ts` checks it.

## Bookings typed by hand

They used to take their `itemRef` from the words typed, so nothing could find their price or their calendar. The form
now offers the catalogue's names, and a name in either language gives the catalogue's own reference (`refOf` in
`web/lib/dashboard/sellable.ts`). Free text still works, for a trip that is not in the catalogue.

## Not built

- More than one supplier. Everything is owed to the one partner.
- A balance across months. Each month is settled on its own.
- Payment fees per booking.
