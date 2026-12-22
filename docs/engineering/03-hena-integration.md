# Hena integration (WhatsApp)

Hena is the messaging platform. This site is one workspace in Hena and talks to it only through Hena's public API and webhooks. No code is copied from Hena and nothing is written to Hena's database.

Checked against the Hena repository on 22 December 2026. Confirm every field against Hena's `/api/v1/openapi.json` before coding the client.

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

## Our side

```
api/src/modules/messaging/
  hena.gateway.ts          the only file that calls hena-client
  templates.map.ts         event + language -> template id and parameter order
  message-log.model.ts     one row per message we asked Hena to send
  inbound.routes.ts        webhook receiver
  inbound.processor.ts     links events to leads and bookings
  automations.service.ts   which event sends what
packages/hena-client/
  client.ts                typed calls, timeouts, idempotency header
  signature.ts             webhook signature check
```

Settings kept encrypted: Hena base URL, API key, webhook signing secret.

## To prepare in Hena

1. A workspace for this brand with its WhatsApp number connected.
2. An API key with scopes `contacts:write`, `conversations:write`, `messages:send`, `templates:read`, `webhooks:manage`.
3. Templates in each language: `enquiry_received`, `booking_confirmed`, `trip_reminder`, `review_request`, `booking_cancelled`.
4. A webhook endpoint pointing at our API.
