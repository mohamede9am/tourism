# Architecture and folder structure

## Stack (ADR 0001)

- `web/`: Next.js App Router, TypeScript strict, Tailwind, typed dictionaries per section (next-intl joins when the dashboard needs it). Public pages are statically generated and revalidated by tag.
- `api/`: Express, Mongoose, TypeScript strict, zod. Same module rules as Hena.
- `packages/seo-core/`: pure TypeScript, no framework. URL rules, hreflang, structured data, sitemap, robots, llms.txt, locale choice, opportunity scoring.
- `packages/hena-client/`: typed client for Hena's public API and webhook signature check (to build).
- MongoDB, Redis (queues and cache), pnpm workspaces, vitest.
- Hosting: the existing Hostinger VPS, one process each for web, api and worker.

## What comes from which repo

| Source | Taken | How |
|---|---|---|
| alkottab | SEO system: sitemap with alternates, robots rules, llms.txt, IndexNow, publish pipeline, Search Console opportunities and scoring, content decay, index status, retro internal links, AI visibility check, SEO audit script, content engine queue | Ported to TypeScript, brand-specific rules removed, split into `seo-core` (pure) and `api/src/modules/seo` (I/O) |
| alkottab | Canonical host redirect, locale cookie, permanent redirect for language-less links | Ported into `seo-core/locale-choice.ts` and `web/middleware.ts` |
| hena | Module layout, layers, boundaries check, env validation, idempotent workers, logging rules, CI tiers | Followed as the engineering standard |
| hena | Public API (`/api/v1`), webhook endpoints | Consumed through `hena-client`; no code copied |

Nothing from alkottab's academy domain (Quran content, teachers, students) is carried over.

## Tree

```
siyaha/
├── api/
│   └── src/
│       ├── entrypoints/            api.ts, worker.ts
│       ├── infra/                  env, logger, redis, queues, http errors
│       ├── db/                     connection, indexes at start
│       └── modules/
│           ├── auth/               admin sign-in, sessions, roles
│           ├── catalog/            destinations, categories, attractions
│           ├── tours/              tours, tiers, group pricing, add-ons, availability
│           ├── packages/           multi-day packages, day-by-day itinerary
│           ├── pricing/            currencies, rates, price lists per section
│           ├── leads/              enquiries, tailor-made requests, pipeline stages
│           ├── bookings/           bookings, statuses, vouchers, partner hand-off
│           ├── partners/           operators, net rates, settlements
│           ├── customers/          customer records, consent
│           ├── reviews/            reviews, moderation, replies
│           ├── content/            guide and history articles, topics, translations
│           ├── content-engine/     title queue, briefs, drafts, quality gate
│           ├── media/              uploads, image variants, alt text
│           ├── seo/                redirects, publish pipeline, IndexNow, Search Console, opportunities, decay, index status, internal links, AI visibility
│           ├── messaging/          Hena client use, templates map, inbound webhook, message log
│           ├── notifications/      email, admin alerts
│           ├── analytics/          events, funnels, attribution
│           ├── settings/           site, sections, integrations
│           └── audit/              admin action log
├── web/
│   ├── app/
│   │   ├── [section]/              public site
│   │   │   ├── page.tsx                        home
│   │   │   ├── [destination]/page.tsx          hub
│   │   │   ├── [destination]/[category]/page.tsx
│   │   │   ├── tours/[slug]/page.tsx
│   │   │   ├── packages/page.tsx, packages/[slug]/page.tsx
│   │   │   ├── attractions/[slug]/page.tsx
│   │   │   ├── guide/[slug]/page.tsx, guide/topics/[topic]/page.tsx
│   │   │   ├── history/[slug]/page.tsx, history/topics/[topic]/page.tsx
│   │   │   ├── guides/[slug]/page.tsx
│   │   │   ├── reviews/, plan-your-trip/, about/, contact/, faq/, legal/[slug]/
│   │   │   └── booking/[reference]/page.tsx    noindex
│   │   ├── dashboard/              admin (see 02-admin-dashboard.md)
│   │   ├── api/revalidate/route.ts
│   │   ├── sitemap.xml/, sitemaps/[name]/route.ts
│   │   ├── robots.ts, llms.txt/route.ts, indexnow-key.txt/route.ts
│   ├── components/
│   │   ├── site/                   header, footer, section switcher, currency
│   │   ├── tour/                   booking box, itinerary, inclusions, price table, map
│   │   ├── content/                article body, table of contents, call-to-action blocks
│   │   ├── seo/                    JsonLd, Breadcrumbs
│   │   ├── dashboard/              tables, forms, charts
│   │   └── ui/                     primitives
│   ├── lib/                        api client, seo helpers (thin wrappers over seo-core)
│   ├── messages/                   en.json, ar.json, de.json, ru.json
│   └── middleware.ts
├── packages/
│   ├── seo-core/
│   └── hena-client/
├── docs/
│   ├── strategy/                   business model, personas, competitors
│   ├── seo/                        keyword research, URL architecture, content plan
│   ├── engineering/                architecture, dashboard, Hena integration
│   └── decisions/                  ADRs
└── scripts/                        seo-audit, boundaries check, seed
```

## Built on the public site after the plan above (2026-12-22)

The tree above is the plan. These pieces were built since and live where the list says:

- Maps: `app/[section]/map`, `map/[slug]`; `components/map/` (Leaflet loaded when the map nears the screen).
- Itineraries: `app/[section]/itineraries`, `itineraries/[slug]`; `components/itinerary/`; `lib/content/seed/itineraries.ts`.
  A day is an existing tour; the page carries `TouristTrip` structured data and no price.
- Search: `app/[section]/search` (noindex); `lib/search.ts` (matching, Arabic normalisation), `lib/search-index.ts`,
  `components/search-box.tsx`.
- Links inside article text: `lib/content/inline.ts`, `components/rich-text.tsx` (`[[kind:id|words]]`).
- Article and topic indexes: `components/article-index.tsx`; history articles one file each under
  `lib/content/seed/history/` with shared `sources.ts`; source labels in two languages (`lib/content/sources.ts`).
- Share image: `app/[section]/opengraph-image.tsx`, `lib/share-image.tsx`.
- Discovery: `lib/llms.ts`, `lib/sitemap-data.ts`; build checks in `scripts/audit-site.mjs` and `scripts/check-bundle.mjs`.
- Dashboard content list (read-only): `lib/dashboard/content-rows.ts`, `components/dashboard/content/`.

## Rules

1. A module imports another only through its `index.ts`.
2. Layers: routes > services > repository interfaces. Each module has `*.types.ts` (schemas and the repository interface), `*.memory.ts` (storage for tests), `*.mongo.ts` (the only files that import mongoose) and `*.routes.ts`. `app.ts` wires them; the entry point picks the Mongo storage.
3. Money is an integer in minor units with a currency code.
4. Every list is paginated; every production query has a named index.
5. Every translatable entity stores one document per section with a shared `translationGroup`; a section's page exists only when its document is published.
6. Publishing anything indexable goes through the publish pipeline in `modules/seo`.
7. Web components never call fetch; they go through `web/lib/api`.
8. Size limits are enforced by ESLint and Prettier (see `eslint.config.mjs`): file 300 lines, function 50 (150 for a component), line 120 characters, 3 parameters, complexity 10.

## Libraries

| Need | Library | Loading rule |
|---|---|---|
| Figure reveal animation | `motion` (LazyMotion, features fetched on demand) | articles only |
| Chart scales | `@visx/scale`, drawn as SVG on the server | no client script |
| Scroll storytelling in history | GSAP ScrollTrigger (to add) | history pages only, on demand |
| Designer-made motion graphics | dotLottie (to add) | when the figure enters the view |
| Tour route maps | Leaflet (to add) | when the map enters the view |
| Interface primitives | Radix + shadcn/ui (to add with the dashboard) | |
| Rich editor with figure blocks | Tiptap (to add with the dashboard) | dashboard only |
| Forms and validation | React Hook Form + Zod (to add with the booking form) | |
| Dashboard data, tables, charts | TanStack Query and Table, Recharts (to add) | dashboard only |

Measured on 2026-12-22: 106 kB first-load JavaScript on tour pages, 117 kB on article pages. The ceiling is 130 kB; the automatic check for it is still to be added to CI.
