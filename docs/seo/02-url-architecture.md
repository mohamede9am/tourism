# URL architecture

Single source of truth in code: `packages/seo-core/src/routes.ts`. No page builds a URL by hand.

## Rules

1. Every public URL starts with a site section: `/en`, `/ar`, `/de`, `/ru` (and `/eg` later).
2. Lowercase, hyphens, no trailing slash, no file extensions, no query strings on indexable pages.
3. Section names (`tours`, `guide`, `history`...) are the same English word in every language. Entity slugs are written per language.
4. Slugs: English and German in ASCII (ä → ae, ß → ss); Russian transliterated to Latin; Arabic kept in Arabic script.
5. No year in a slug. A page about 2027 prices keeps one slug forever and changes its title and content.
6. A slug that changes leaves a 308 redirect behind, stored in the database and editable from the dashboard.
7. One host only: `www` redirects with 308 to the bare domain.
8. Filters, search and pagination beyond page 1 are `noindex, follow` and never appear in the sitemap.

## Map

| Page type | Pattern | Example | Target intent |
|---|---|---|---|
| Home | `/{s}` | `/en` | brand |
| Destination hub | `/{s}/{destination}` | `/en/cairo` | "cairo tours" |
| Destination category | `/{s}/{destination}/{category}` | `/en/cairo/pyramids-tours` | "pyramids cairo tour" |
| Tours index | `/{s}/tours` | `/en/tours` | "egypt tours" |
| Tour | `/{s}/tours/{slug}` | `/en/tours/giza-pyramids-grand-egyptian-museum-private-tour` | transactional |
| Package | `/{s}/packages/{slug}` | `/en/packages/cairo-4-days` | transactional |
| Packages index | `/{s}/packages` | `/en/packages` | "egypt tour packages" |
| Attractions index | `/{s}/attractions` | `/en/attractions` | hub |
| Attraction | `/{s}/attractions/{slug}` | `/en/attractions/grand-egyptian-museum` | "grand egyptian museum tickets" |
| Travel guide index | `/{s}/guide` | `/en/guide` | hub |
| Travel guide article | `/{s}/guide/{slug}` | `/en/guide/is-cairo-safe` | informational |
| Guide topic | `/{s}/guide/topics/{topic}` | `/en/guide/topics/planning` | hub |
| History index | `/{s}/history` | `/en/history` | "ancient egypt history" |
| History article | `/{s}/history/{slug}` | `/en/history/cleopatra` | informational, large volume |
| History era or theme | `/{s}/history/topics/{topic}` | `/en/history/topics/old-kingdom` | hub |
| Map index | `/{s}/map` | `/en/map` | "cairo attractions map" |
| Themed map | `/{s}/map/{slug}` | `/en/map/islamic-cairo` | "islamic cairo map" |
| Itineraries index | `/{s}/itineraries` | `/en/itineraries` | "cairo itinerary" |
| Itinerary | `/{s}/itineraries/{slug}` | `/en/itineraries/two-days-in-cairo` | "2 days in cairo" |
| Guide (person) | `/{s}/guides/{slug}` | `/en/guides/ahmed-hassan` | trust |
| Reviews | `/{s}/reviews` | `/en/reviews` | trust |
| Tailor-made request | `/{s}/plan-your-trip` | `/en/plan-your-trip` | lead |
| Search | `/{s}/search` | `/en/search` | noindex, not in the sitemap |
| Static | `/{s}/about`, `/contact`, `/faq`, `/legal/{slug}` | | |
| Booking status | `/{s}/booking/{reference}` | | noindex |

Origin hubs reuse the destination pattern: `/de/hurghada` and `/de/hurghada/cairo-day-trips` hold the "Cairo from Hurghada" pages.

Reserved first segments (never a destination slug): `tours`, `packages`, `attractions`, `guide`, `guides`, `history`, `map`, `itineraries`, `search`, `reviews`, `plan-your-trip`, `about`, `contact`, `faq`, `legal`, `booking`, `api`, `dashboard`.

## Internal linking model (hub and spoke)

- A tour links up to its destination hub and category, and across to 3 related tours and the attractions it visits.
- An attraction links to every tour that visits it and to its history articles.
- A history or guide article links to one primary tour (the call to action), one attraction, and its topic hub.
- A destination hub links to all its categories, top tours, attractions and newest guides.
- Breadcrumbs on every page mirror the URL and are emitted as `BreadcrumbList`.

## Language and hreflang

| Section | Language | hreflang | Currency | Status |
|---|---|---|---|---|
| `en` | English | `en` | USD | launch |
| `ar` | Arabic (Gulf) | `ar` | USD | launch |
| `de` | German | `de` | USD | written, off until a German speaker has read it |
| `ru` | Russian | `ru` | USD | phase 2 |
| `eg` | Arabic (Egypt) | `ar-EG` | USD | phase 3 |

- Every section prices in US dollars today. Each section has its own `currency` field in `sections.ts`, so showing euros in the German section later is a configuration change plus a price list, not a rebuild.
- `/` opens English for everyone who has not chosen another language (owner, 2026-12-23). A German reader arrives on `/de` from a German search result, through hreflang, or from the language links in the header. The code can choose by the browser's language instead: one line in `web/middleware.ts`.
- `x-default` points at `en`.
- A page lists only the translations that really exist and are published; a missing translation is never faked.
- Redirect by browser language happens on `/` only, never on a deep link, and never by IP. The visitor's choice is saved in a cookie.

## Indexing

- `sitemap.xml` is an index of one sitemap per page type per section, each entry carrying its hreflang alternates.
- `lastmod` is written only from a real content date.
- `robots.txt` blocks `/dashboard`, `/api/` and `/*/booking/`; a non-production site blocks everything.
- `llms.txt` lists the hubs, top tours and cornerstone articles for AI answer engines.
- Publishing a page triggers: revalidate, IndexNow (Bing, Yandex), Search Console sitemap ping.

## Checks that run on every build

`pnpm audit:site` reads every built public page and fails the build on: a missing title or description, anything but
one `h1`, a canonical that does not point at the page itself, an hreflang that points at a page that was not built or
is not returned by it, structured data that is not valid JSON, an internal link to a page that was not built, and an
article with no link to a tour or no sources. It warns on titles over 60 characters, descriptions outside 70 to 160,
two pages sharing a title or description, and pages nothing links to. `pnpm check:bundle` holds every public page
under 130 kB of first-load JavaScript. Both run in CI after the build.

## Discovery files and the share image

- `llms.txt` (`web/lib/llms.ts`) lists destinations, tours, packages, attractions, guide and history articles with
  their topic pages, the maps, the planner and the itineraries. A test fails when it links a page that is in no
  sitemap, or when a sitemap lists a page twice (`web/test/discovery.test.ts`).
- Each section has one share image at `/{s}/opengraph-image`, built at build time from the brand name and the home
  page headline (`web/lib/share-image.tsx`). Every page points at it in Open Graph and in a large Twitter card. The
  image renderer joins Arabic letters but lays words left to right, so Arabic words are placed one by one from the
  right; a designed image per page type would replace this later.
- An itinerary adds no price and no schedule of its own: each day is an existing tour (`seed/itineraries.ts`).
- Search (`/{s}/search`) runs in the browser over a small index the server sends with the page: tours, packages,
  itineraries, attractions and articles in the reader's language (`web/lib/search-index.ts`). The query and the text
  are normalised first, so Arabic spelling variants and vowel marks match (`web/lib/search.ts`). The page is
  `noindex, follow` and stays out of the sitemap and `llms.txt`.
