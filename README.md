# Siyaha (working name)

A tourism brand for Cairo: a knowledge site about Egypt's history and how to visit it, where every page leads to a tour we sell and a licensed partner operates.

Status on 2026-12-23:
- Public site: static pages in English and Arabic. Tours with an hour-by-hour programme, a strip showing where the
  day goes and a route map; packages; day-by-day itineraries; 16 attractions with photos, grouped by theme; themed
  maps; sourced history articles with figures drawn to scale and a line of time that places every history page;
  guides; a trip planner; site search; about, contact, questions and privacy pages.
- Booking: a tour with a schedule is booked and paid for on the site (Stripe, Kashier), in US dollars, with a
  calendar of free days, a held place during payment, a voucher and reviews from real bookings. **Not yet run with
  real keys or a real database**: see `docs/engineering/08-online-booking.md`.
- Content this round: 186 static pages. Eight single-monument pages tied to their sites, four- and five-day plans,
  'Best time to visit Cairo' on official climate averages and 'Who built the pyramids of Giza?'. The 50 pages that
  matter before launch, with their target searches and status, are in `docs/seo/05-page-plan-50.md`.
- Home page: a day planner (1 to 5 days and the month, with Cairo's average temperatures), places by theme and the
  first questions of a trip, each answering the visitor's choice. Place pages say what to see, how tickets work and
  when they open, with the day the hours were read. 210 static pages, 103 photos served by the site.
- A series on Islamic history and religious landmarks has begun (`docs/content/02-...`): Salah al-Din, the battles of
  the Prophet in order (the page that lists the series), Badr and Uhud are written, with maps drawn to scale. The
  battles are a numbered series: each story shows the whole series and where it stands in it. No picture in the
  series shows a person.
- Performance (Lighthouse, mobile emulation, local build, 2026-12-23): home 92, article 95, tour 94, Arabic home 93;
  layout shift 0 on all four. Photos and fonts are served by the site itself with a one-year cache.
- Visitor's assistant on every page: answers from the site's own pages, with a model when a key is set.
- Dashboard (`/dashboard`): overview, requests, calendar, tours, availability and prices, payments, reviews,
  visitor questions, places, articles, photos, packages, SEO, redirects, notebook, booking platforms, assistant and settings (brand,
  colours, contact), in Arabic and English.
- API: Express modules with tests against in-memory storage. The MongoDB classes are written and have not been run
  against a real database.
- Tours, schedules, reviews and settings reach the site through `pnpm sync:catalog` followed by a build.
- Not built: WhatsApp messages through Hena, a cancellation policy.

## Read first

| Document | What it holds |
|---|---|
| `docs/strategy/01-business-model.md` | How the business works, revenue, market price ranges, package tiers, risks |
| `docs/strategy/02-personas.md` | Who we sell to and in what order |
| `docs/strategy/03-competitors-and-features.md` | Competitors and the features tourism sites share |
| `docs/strategy/04-booking-price-check.md` | Tour and hotel prices seen on Booking.com |
| `docs/strategy/05-distribution-platforms.md` | Publishing on Viator, Booking, GetYourGuide and Expedia |
| `docs/strategy/06-feature-gap.md` | What booking scripts and operator software offer that we do not yet, by priority |
| `docs/seo/01-keyword-research.md` | Semrush figures collected so far and the decisions they led to |
| `docs/seo/02-url-architecture.md` | Every URL pattern, slug rules, hreflang, indexing |
| `docs/seo/03-content-plan.md` | The knowledge content plan and the call-to-action rule |
| `docs/seo/05-page-plan-50.md` | The 50 pages that matter before launch: target searches, method, status |
| `docs/engineering/01-architecture.md` | Stack, folder tree, what is reused from alkottab and Hena |
| `docs/engineering/02-admin-dashboard.md` | Every dashboard screen and the build order |
| `docs/engineering/10-content-seo-ai.md` | Articles, photos, packages, SEO, redirects and AI writing |
| `docs/design/01-review-2026-12-24.md` | Design review: research, findings, numbers, what is next |
| `docs/engineering/03-hena-integration.md` | WhatsApp through Hena: flows, templates, what to prepare |
| `docs/engineering/14-partner-account.md` | What the partner charges, what each month owes them, and what was paid |
| `docs/engineering/15-channels.md` | Selling on Viator, GetYourGuide, Booking.com and Expedia from one calendar |
| `docs/engineering/05-ai-assistant.md` | The assistant: what it knows, how modules feed it, what is left |
| `docs/engineering/04-reuse-from-hena.md` | Payments and engineering base to take from Hena, and how each piece changes |
| `docs/engineering/08-online-booking.md` | Availability, checkout, Stripe and Kashier, webhooks, reviews, the sandbox checklist |
| `docs/engineering/09-visitor-assistant.md` | The assistant on the public site: how it answers, limits, privacy |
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

1. Owner: Stripe and Kashier test keys, a MongoDB instance, and the cancellation policy; then the sandbox checklist
   in `docs/engineering/08-online-booking.md`.
2. Owner review of the drafts: tour schedules and prices with the partner, the privacy page, article facts flagged in
   `docs/content/01-history-style-guide.md`.
3. Messages through Hena: booking confirmed, reminder, review request (`docs/engineering/03-hena-integration.md`).
4. The high-priority gaps in `docs/strategy/06-feature-gap.md`: unfinished bookings, promo codes, add-ons, the day
   sheet for guides, search by date.
5. Editor for itineraries. (Accounts, roles, and the editors for packages and articles are built.)

Run `pnpm verify`, `pnpm build`, `pnpm audit:site` and `pnpm check:bundle` before any commit.
