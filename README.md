# Siyaha (working name)

A tourism brand for Cairo: a knowledge site about Egypt's history and how to visit it, where every page leads to a tour we sell and a licensed partner operates.

Status on 2026-12-22:
- Public site: 155 static pages in English and Arabic. Tours with an hour-by-hour itinerary and a route map, packages
  day by day, day-by-day itineraries for one, two and three days, 16 attractions grouped by theme, themed maps,
  thirteen sourced history articles and three guides grouped by topic with links between them, a trip planner, site
  search that understands Arabic spelling variants, a share image per language, and about, contact, questions and
  privacy pages. Sources are labelled in both languages. Tour copy, schedules and coordinates are drafts; there are
  no prices yet.
- Dashboard (`/dashboard`): overview, visitor requests, calendar, tours, places, content (read-only), notebook, booking platforms and
  assistant, in Arabic and English.
- API: admin modules with tests for the notebook, booking-platform listings, bookings with a calendar, the tour
  and places catalogue, visitor requests and the assistant's knowledge layer. Tests run against in-memory storage; the MongoDB storage classes are
  written and have not been run against a real database yet.
- Tours edited in the dashboard reach the site through `pnpm sync:catalog` followed by a build.
- Not built: admin accounts (the API is guarded by one token for now), payments, the Hena link.

## Read first

| Document | What it holds |
|---|---|
| `docs/strategy/01-business-model.md` | How the business works, revenue, market price ranges, package tiers, risks |
| `docs/strategy/02-personas.md` | Who we sell to and in what order |
| `docs/strategy/03-competitors-and-features.md` | Competitors and the features tourism sites share |
| `docs/strategy/04-booking-price-check.md` | Tour and hotel prices seen on Booking.com |
| `docs/strategy/05-distribution-platforms.md` | Publishing on Viator, Booking, GetYourGuide and Expedia |
| `docs/seo/01-keyword-research.md` | Semrush figures collected so far and the decisions they led to |
| `docs/seo/02-url-architecture.md` | Every URL pattern, slug rules, hreflang, indexing |
| `docs/seo/03-content-plan.md` | The knowledge content plan and the call-to-action rule |
| `docs/engineering/01-architecture.md` | Stack, folder tree, what is reused from alkottab and Hena |
| `docs/engineering/02-admin-dashboard.md` | Every dashboard screen and the build order |
| `docs/engineering/03-hena-integration.md` | WhatsApp through Hena: flows, templates, what to prepare |
| `docs/engineering/05-ai-assistant.md` | The assistant: what it knows, how modules feed it, what is left |
| `docs/engineering/04-reuse-from-hena.md` | Payments and engineering base to take from Hena, and how each piece changes |
| `docs/decisions/` | Decision records |

## Code

- `packages/seo-core`: sections and markets, slug rules per language, the route registry, hreflang, sitemaps, robots.txt, llms.txt, section choice by browser language, structured data, IndexNow, Search Console opportunity scoring, content decay, page audit and keyword conflicts.
- `api`: Express and Mongoose in TypeScript. Modules: `notes`, `integrations`, `bookings`, `assistant`. Storage sits behind repository interfaces; only `*.mongo.ts` files import mongoose, and modules reach each other through `index.ts` (both enforced by ESLint).
- `web`: Next.js site. Pages: home, destination, category, tours, packages, attractions, guide and history, each with its index page. Articles render infographic blocks (bars, timeline, stats, steps). Middleware for section choice and the canonical host. `sitemap.xml` index with one file per page type, `robots.txt`, `llms.txt`, IndexNow key route. WhatsApp buttons carry a page reference.

```
pnpm install
pnpm verify                      # format, lint, types, tests
cp web/.env.example web/.env.local
pnpm --filter @siyaha/web dev    # http://localhost:3000
```

The site answers `noindex` and a closed `robots.txt` until `SITE_INDEXABLE=true`.

## Next

1. Owner review of the drafts: tour schedules and copy with the partner, coordinates, the privacy page, article facts
   flagged in `docs/content/01-history-style-guide.md`.
2. Run the MongoDB classes against a real database, and rebuild the site automatically when a tour is published.
3. Admin accounts and roles in place of the single token.
4. Editors for packages, itineraries and articles (the dashboard lists them read-only today).
5. Prices from the partner's net rates, payments in US dollars, and the Hena link.

Run `pnpm verify`, `pnpm build`, `pnpm audit:site` and `pnpm check:bundle` before any commit.
