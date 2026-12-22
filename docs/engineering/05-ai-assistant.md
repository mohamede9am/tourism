# AI assistant

An assistant inside the dashboard that knows the business: notes, tours and prices, platform listings, upcoming bookings, SEO numbers. The groundwork is built; no language model is connected yet.

## How it is built

Each module decides what the assistant may know by exposing a `KnowledgeProvider` (`api/src/modules/assistant/assistant.types.ts`). The assistant never reads another module's storage. Adding knowledge from a new module is one provider and one line in `api/src/app.ts`.

| Provider | Shares | Never shares |
|---|---|---|
| `notes` | Notes with "share with assistant" on (the default) | Notes switched off |
| `integrations` | Listings per platform and status | |
| `bookings` | The next 30 days as counts: guests per day and booking source | Customer names, phones, emails |
| to add: `catalog` | Tours, packages, tiers, prices, inclusions | Partner net rates unless the owner allows it |
| to add: `content` | Published articles and their sources | Drafts |
| to add: `seo` | Search Console opportunities, decaying pages, index problems | |
| to add: `docs` | The strategy documents in `docs/` | |

Endpoints (admin only):
- `GET /api/admin/assistant/knowledge`: exactly what the assistant would be given. The owner can read it before any model sees it.
- `POST /api/admin/assistant/ask`: answers 503 `assistant_not_configured` until a model is connected.

The model sits behind the `AssistantModel` interface, so the provider can change without touching the rest.

## Steps to finish

1. Connect a model behind `AssistantModel`, with the key in the environment and a monthly spend cap.
2. Retrieval: when the knowledge outgrows one prompt, index it (embeddings in MongoDB) and pass only the relevant parts.
3. Answers quote which knowledge section they rest on; when nothing covers the question the assistant says so.
4. Tools, read-only first: search bookings by date, list listings by platform, look up a tour. Write actions (create a note, draft a WhatsApp reply) only with the admin's confirmation on screen.
5. A log of every question, the knowledge passed, and the cost.
6. Later: the same knowledge behind Hena's AI agent for customer WhatsApp replies, limited to public facts (tours, prices, policies).

## Rules

- Customer personal data is never sent to a model.
- The assistant states facts only from the knowledge it was given.
- Nothing it writes reaches a customer without a person approving it.
