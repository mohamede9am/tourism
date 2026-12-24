# Hena integration (WhatsApp)

Hena is the messaging platform. This site is one workspace in Hena and talks to it only through Hena's public API and webhooks. No code is copied from Hena and nothing is written to Hena's database.

Checked against the Hena repository on 24 December 2026 (API 1.30.0): a trial run validated every request and answer against Hena's own `openapi/public-v1.json`. No real workspace, key or phone has been used yet.

## What is built

Four messages go by themselves. Each is off until the owner switches it on under WhatsApp messages in the dashboard.

| Message and template name | When | For |
|---|---|---|
| `booking_confirmed` | within a minute of the payment | bookings made on the site after the switch was turned on |
| `trip_reminder` | 18:00 the day before, Cairo time | every confirmed booking of ours; not one made that same evening |
| `review_request` | 11:00 the day after the last day | bookings made on the site |
| `booking_cancelled` | within a minute | someone whose confirmation went out |

- **Nobody is written to without agreeing.** The booking form has an unticked box, shown only while a confirmation or a reminder is switched on; the team's own form has the same box. A booking that came from Viator, Booking and the like is never messaged: those platforms have their own rules.
- **What to send follows from the bookings** (`due.ts`), so a crash loses nothing. Every minute the API looks at bookings changed in the last day, starting tomorrow, or ended yesterday, and writes down what is due. One row for each booking and kind (a unique index) makes a second message impossible on any number of servers.
- **One call to Hena**: `POST /conversations` opens the chat, adds the contact and sends the template. Our row's id is both the `Idempotency-Key` and the `client_reference`. The question "is it still due" is asked again just before sending.
- **Trouble that passes** (a network fault, a limit, a template not approved yet) is tried again after 1, 5, 15, 60 and 180 minutes. A refusal is shown as failed with Hena's own code, and the team can try again.
- **News comes back** to `POST /api/webhooks/hena` (Standard Webhooks signature on the raw body, five minutes of tolerance): sent, delivered, read, failed. It only moves a message forward.
- **Never logged or listed**: phone numbers, names, message text, the customer's secret link, any key.

## Settings (server environment only)

| Name | What |
|---|---|
| `HENA_API_KEY` | `hena_test_…` simulates and reaches nobody; `hena_live_…` sends. Scopes: `messages:send`, `templates:read`, `contacts:write` |
| `HENA_CHANNEL_ID` | the id of the WhatsApp number in Hena (`GET /channels`) |
| `HENA_WEBHOOK_SECRET` | the `whsec_…` of the webhook endpoint |
| `HENA_API_URL` | only to use another address than `https://gethena.com/api/v1` |

## To prepare in Hena

1. A workspace for this brand with its WhatsApp number connected.
2. The key above, and a webhook endpoint for `message.status_updated` pointing at our API.
3. The four templates, category Utility, in `en` and `ar`. The dashboard shows each text to copy and whether Hena has it approved. WhatsApp may decide that `review_request` is Marketing; Hena then also asks for a marketing consent we do not collect, and that message stays failed until the template is worded and approved as Utility.

## Not built yet

- Linking an incoming chat to its request through the code in the visitor's first message (flow 2 below).
- An email when a message cannot be sent.

The rest of this page is the design the module started from. Requests from the site carry no phone number (the visitor opens WhatsApp themselves), so flow 1's first message is not needed.

## What Hena offers that we use

| Need | Hena operation | Scope |
|---|---|---|
| Save the visitor as a contact | `POST /api/v1/contacts` with `phone`, `name`, `tags`, `fields`. Returns `id` and `created`. | `contacts:write` |
| Open a conversation with a template | conversation start operation | `conversations:write`, `messages:send` |
| Send a template or a text | `POST /api/v1/messages` with `conversation_id` and either `text` or `template {id, params}`; needs an `Idempotency-Key` header; returns 202 `queued`. | `messages:send` |
| Our own id on a message | `client_reference` (up to 100 visible characters) | |
| List approved templates | `GET /api/v1/templates` | `templates:read` |
| Hear about replies and delivery status | webhook endpoints, signed, header `webhook-signature` | `webhooks:manage` |

Limits to design around:
- A free text is allowed only inside WhatsApp's reply window. The first message to someone who has not written must be an approved template.
- Marketing consent cannot be set through the API. Messages we send on a form submit are service messages about that request.
- A test key simulates sends and never delivers.

## Flows

### 1. Enquiry or booking form submitted

1. Web posts the form to our API. The lead is saved first; WhatsApp never blocks the form.
2. Our API enqueues `messaging.lead-received` with job id = lead id.
3. The worker calls Hena: create contact (tags: section, source page type; fields: tour, travel date, party size), start the conversation with the `enquiry_received_{language}` template, `client_reference` = `lead:{id}`, `Idempotency-Key` = `lead:{id}:received`.
4. The message row is saved as `queued` before the call and updated from the webhook.
5. On failure: retry with backoff; after the last retry the lead is flagged "WhatsApp not sent" on the dashboard and an email goes to the customer instead.

### 2. Visitor taps the WhatsApp button

The button opens `wa.me` with a prefilled text that carries a short reference (`Ref: T-48213`). When the inbound webhook arrives, the reference links the conversation to the page, section and campaign. This is the only way a chat that starts on WhatsApp gets attribution.

### 3. Booking lifecycle

| Event | Template | When |
|---|---|---|
| Booking confirmed | `booking_confirmed` | immediately |
| Reminder | `trip_reminder` with guide name, pickup time and place | 18:00 the day before, in Cairo time |
| Review request | `review_request` | the day after the trip |
| Cancelled | `booking_cancelled` | immediately |

### 4. Inbound

`POST /api/webhooks/hena` on our API: verify the signature on the raw body, save the raw event, enqueue, answer 200. The worker links the event to a lead or booking and updates the message log and the dashboard inbox.
