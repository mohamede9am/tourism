# What to take from Hena, and how to change it

Owner's instruction (2026-12-22): take the payment and billing part from Hena and whatever else helps, and improve each piece instead of copying it as it is.

Read from the Hena repository on 2026-12-22. Nothing is ported yet: this is the plan for the API phase.

## Payments

Hena's billing module is about 17,000 lines and is built for subscriptions: plans, renewals, add-ons, packs, plan changes, pauses. A tour is paid once (a deposit or the full amount), so most of it does not apply. What does:

| Hena piece | What it does there | Here | Change |
|---|---|---|---|
| `billing-checkout*.ts`, `billing-checkout-kashier.ts` | Creates a payment session and records the checkout before the customer pays | Booking checkout: deposit or full payment | One-off only; the checkout row belongs to a booking, not an organization |
| Kashier webhook handling and signature check | Verifies the signature on the raw body, settles once | Same | Keep the "settle once" rule; add booking status transitions |
| `billing-ledger.*` | Append-only ledger, integer minor units | Payments, refunds and partner settlements | Add the partner's share as its own entry type, so the monthly settlement is a ledger query |
| `billing-double-pay.ts` | Stops a second payment for the same thing | Same, keyed by booking | |
| `billing-kashier-held.service.ts`, `billing-kashier-reconcile.ts` | A payment with no clear answer is held, then checked against Kashier's own records | Same | Hold the booking as "payment being confirmed" and tell the customer on WhatsApp |
| Refund check (a payment notification resent as a refund is refused) | Security | Same | Add cancellation policy rules: free until 24 hours before |
| `billing-fx.ts` | Converts dollars to pounds at the day's rate for Kashier | Not taken | The charge is in dollars; see below |
| `billing-coupon*.ts` | Discount codes | Later | One-off codes only |
| `billing-documents.*`, receipts | Receipts | Booking voucher and receipt | PDF voucher with the pickup details |

Not taken: plans, plan versions, renewals, add-ons, packs, auto top-up, pause, agreements, entitlements, usage.

Decided by the owner (2026-12-22): the charge itself is in US dollars. The customer sees dollars on the site, pays dollars, and sees dollars on the card statement; no Egyptian pound amount exists anywhere. So `billing-fx.ts` is not taken, and Hena's Kashier adapter is not reused as it is, because it charges in pounds. Everything around it (checkout record before payment, signature check on the raw body, settle once, held payments, ledger) is provider-independent and is taken behind one `PaymentProvider` interface.

Still open: which provider. It must charge and settle in dollars for the legal entity that receives the money, and that entity is not decided yet (the partner's company or the owner's own). No provider is named here until its dollar terms are confirmed in writing by the provider.

## Engineering base

| Hena piece | Here |
|---|---|
| Module layout and `check:boundaries` | Same rule, enforced from the first API commit |
| Env validation that rejects weak secrets | Same |
| `tenant-plugin` and tenant isolation | Not needed: one brand, one database. Dropping it removes a whole class of code |
| Queues (BullMQ), idempotent workers, one file per lane | Same, with three lanes: messaging, seo, payments |
| Inbound webhook pattern (verify raw body, save, enqueue, answer 200) | Same, for Kashier and for Hena's own webhooks to us |
| `db/transaction.ts`, `db/indexes.ts` | Same |
| pino logging with request id, no secrets or message content | Same |
| `.claude/hooks/guard.mjs`, `format.mjs` | Same |
| CI tiers, `scripts/check-i18n.mjs` | Same, extended to four languages |
| `audit` module | Same, for every dashboard action |
| `auth`, account security plan | Admin sign-in only; no customer accounts at launch |
| `seo`, `store-seo`, `incoming-links` modules | Compare with the alkottab port and take what is stronger |

## Order

1. Infra, db, auth, audit (the base).
2. Catalog, tours, packages, pricing.
3. Leads, bookings, messaging through Hena.
4. Payments: checkout, webhook, ledger, hold and reconcile, refunds.
5. Partner settlements and vouchers.
