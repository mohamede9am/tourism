# Siyaha (working name)

A tourism brand for Cairo: a knowledge site about Egypt's history and how to visit it, where every page leads to a tour we sell and a licensed partner operates.

Status on 2026-12-22: the public site runs on sample content (40 static pages in English and Arabic) with the full SEO layer: tours, packages, attractions, guide and history with infographics. The SEO rules package has 34 passing tests; lint, format, types and build are checked in CI. The API, the database and the dashboard are not built yet, so content still comes from `web/lib/content/seed.ts`.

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
| `docs/engineering/04-reuse-from-hena.md` | Payments and engineering base to take from Hena, and how each piece changes |
| `docs/decisions/` | Decision records |

## Code

- `packages/seo-core`: sections and markets, slug rules per language, the route registry, hreflang, sitemaps, robots.txt, llms.txt, section choice by browser language, structured data, IndexNow, Search Console opportunity scoring, content decay, page audit and keyword conflicts.
- `web`: Next.js site. Pages: home, destination, category, tours, packages, attractions, guide and history, each with its index page. Articles render infographic blocks (bars, timeline, stats, steps). Middleware for section choice and the canonical host. `sitemap.xml` index with one file per page type, `robots.txt`, `llms.txt`, IndexNow key route. WhatsApp buttons carry a page reference.

```
pnpm install
pnpm verify                      # format, lint, types, tests
cp web/.env.example web/.env.local
pnpm --filter @siyaha/web dev    # http://localhost:3000
```

The site answers `noindex` and a closed `robots.txt` until `SITE_INDEXABLE=true`.

## Next

1. `api/`: env, database, auth, then catalog and tours; swap `web/lib/content/repository.ts` from the seed to the API.
2. Dashboard: tours editor, attractions, articles, redirects.
3. Leads, bookings and the Hena link.
