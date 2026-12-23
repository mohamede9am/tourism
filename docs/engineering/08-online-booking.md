# Online booking: availability, checkout, payments, reviews

Built 22 to 23 December 2026. Payments were ported from Hena's billing module and reshaped for a one-off purchase
(`04-reuse-from-hena.md` says what was taken). **No real payment has been made yet**: every provider call in the
tests goes to a pretend provider. The sandbox checklist at the end is what stands between this and a first sale.

## How a booking runs

1. The tour page asks `GET /api/public/availability/:tourRef` for the days of a month for a party size. Each day is
   `available`, `last`, `full`, `closed`, `too_late` or `past`, with its price for that party.
2. `POST /api/public/checkout` quotes the day again on the server, refuses a total that differs from the one the
   visitor saw, and holds the place: the booking is written first, then its turn is checked, so of two people
   asking for the last place the first keeps it. A hold lasts 40 minutes; the payment page 35.
3. The visitor pays on the provider's page (Stripe Checkout or Kashier's hosted page). Card details never reach us.
4. The provider calls `POST /api/webhooks/stripe` or `/api/webhooks/kashier`. The signature is checked on the raw
   body; a Stripe session is read back from Stripe before it counts; an amount that does not match is marked
   `mismatch` and not confirmed. Applying an event twice changes nothing.
5. The visitor lands on `/{section}/booking/{reference}?t={secret}`: the voucher with a QR code, a calendar file and
   a print layout. The secret is in the link only and is never listed in the dashboard.
6. After the day of the tour the same link offers a review form: one per booking, published after the team reads it.

## Settings (server environment only, never in the dashboard or the repository)

| Variable | Meaning |
|---|---|
| `API_PUBLIC_URL` | The API's public address; providers call the webhooks on it |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe. A test key makes test payments; the live guard refuses a test event on live keys and the reverse |
| `KASHIER_MERCHANT_ID`, `KASHIER_API_KEY`, `KASHIER_SECRET_KEY`, `KASHIER_MODE` | Kashier; mode is `test` or `live` |
| `KASHIER_CURRENCY` | `USD` (default). `EGP` charges in pounds at `KASHIER_EGP_PER_USD` and tells the customer so before paying. Off unless the owner sets it; the site's rule is US dollars |

A provider with no keys is not offered. With none, the booking button still shows the calendar and the pay step says
online payment is not available.

Webhook addresses to enter at the providers: `{API_PUBLIC_URL}/api/webhooks/stripe` (events
`checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`,
`charge.refunded`) and `{API_PUBLIC_URL}/api/webhooks/kashier`.

## Dashboard

- **Availability and prices**: weekly days, parties per day, largest party, cut-off, how far ahead, start time, price
  per adult by party size, child percentage, closed or special days, notes shown on weekdays.
- **Payments**: every payment with its state, and which providers are connected.
- **Reviews**: read, publish, hide, reply; copy in a review published elsewhere with its source.

A schedule reaches the public site through `pnpm sync:catalog` and a build, like the rest of the catalogue.

## Sandbox checklist before real money

- [ ] MongoDB: run the API against a real database; the schedule, payment, booking, review and question
      repositories have only run in memory.
- [ ] Stripe test mode: one paid booking end to end, one expired page, one refund from the Stripe dashboard.
- [ ] Kashier test mode: confirm the order field (`order` and `merchantOrderId` are both sent), the format of the
      webhook amount (major or minor units are both read), and whether the account takes US dollars.
- [ ] A written cancellation and refund policy on the site (postponed by the owner; the pay step says to ask on
      WhatsApp first).
- [ ] Rate limits: the web server forwards visitor requests, so the API's per-address limits act on the whole site.
      Pass the visitor's address through, or limit on the web server.
- [ ] Who receives the money and issues the receipt: the brand or the licensed partner.
