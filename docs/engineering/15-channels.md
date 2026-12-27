# Selling on Viator, GetYourGuide, Booking.com and Expedia from one calendar

`api/src/modules/channels` lets a platform read our open days, hold a place, sell it and cancel it by itself. Every sale
takes its place in the same turn as the site's own checkout (`bookings.inTurn`, key `tourRef|date`), so the last place of
a day is sold once whoever asks first.

## Two doors, one engine

| Door | Address | Who uses it | Signs in with |
| --- | --- | --- | --- |
| GetYourGuide Supplier API | `/api/channels/gyg/1/...` | GetYourGuide | Basic auth, `GYG_INBOUND_USER` and `GYG_INBOUND_PASSWORD` |
| OCTO, the open standard | `/api/channels/octo/...` | A reseller or a channel manager that speaks it | Bearer key, one for each platform: `OCTO_KEY_VIATOR`, `OCTO_KEY_BOOKING`, `OCTO_KEY_EXPEDIA` |

`calendar.ts` (what may be sold and at what price) and `reservations.ts` (hold, confirm, release, cancel) know nothing of
either protocol. A new protocol is a `*.shape.ts` that translates and a `*.routes.ts` that answers.

A key opens only the tours connected to its own platform and the bookings that platform made.

## What a platform may sell

A tour is sold on a platform only when all of these hold: it is published, its schedule is open with a price list, and
its listing in **Platforms** has "Sells straight from our calendar" switched on. Anything else is answered as unknown.

A tour with levels is one product for each level: `tourRef~levelId` on GetYourGuide, a product with options in OCTO.
The name of a level can change; its id cannot, since bookings and platforms keep it.

Prices are sent as steps of party size. A tour is private, so free places are whole parties, each at its largest. A
platform counts steps by ticket category and we count by the whole party, so for a family it may charge a little more
than the site. The sale stands at what the customer paid, and the difference is written in the booking's notes.

## Life of a sale

1. **Hold**: a pending booking with `channel.holdExpiresAt`, 60 minutes. It closes the day everywhere.
2. **Paid**: the same booking becomes confirmed, with the customer's details. Asked twice, it is still one booking.
3. **Not paid**: `holdsPlace` stops counting it the minute it runs out, and the round cancels it.
4. **Changed on GetYourGuide**: they book anew under the same number, then cancel the old one. The new one is allowed on
   a full day when the old one is the same sale.

`round.ts` runs every minute: it drops holds that ran out, then tells GetYourGuide about every day in the next 120 whose
free places differ from what it was last told. A day counts as told only once they accept it, so a failed call is made
again. OCTO has no push; the caller asks.

## A platform that is not connected

`by-hand.ts` compares the calendar with what the team already did, and lists the days to close there, or to open again
after a cancellation, for the next 90 days. The list empties by itself once the listing is connected.

## Money

The booking keeps the listing's commission as it was on the day of the sale. The owner's account takes it off what is
left; a platform booking whose commission was never entered counts as incomplete, never as free of commission.

## Privacy

`ChannelCall` holds the call's name, codes, product and our reference. Never a name, a number or an address. It is
deleted after 60 days.

## What is checked, and what is not

Checked: `api/test/channels.test.ts` plays both protocols against the real app, including two platforms asking for the
last place at once.

The account on each platform has to be the operating partner's (checked 27 December 2026): GetYourGuide accepts only
direct operators and refuses resellers, travel agencies and destination management companies, and Viator requires public
liability insurance and the local licences. GetYourGuide's terms also ask for a price at least as good as our own site's,
so a tour has one price everywhere.
Sources: https://supply.getyourguide.support/hc/en-us/articles/13980993520925-Who-can-apply-to-be-a-Supply-Partner ,
https://www.getyourguide.com/c/supplier-terms-and-conditions/

Not checked: nothing has talked to a real platform. Before going live:

- GetYourGuide: accepted as a supplier, keys agreed in their Integrator Portal, their self-test, then their certification.
  Two points to settle with them: whether `retailPrice` in `book` is for one ticket (we read it so, as in their
  example) and whether prices are taken from the API or typed on their side.
- OCTO: the error statuses and the cancel and extend bodies were written from the published standard; the page was cut
  short, so run its validator against a staging server before giving anyone a key.
- MongoDB: the stores have not run on a real server in this workspace.

Sources, read 26 December 2026: https://integrator.getyourguide.com/documentation/overview ,
https://docs.octo.travel , https://docs.viator.com/supplier-api/technical/
