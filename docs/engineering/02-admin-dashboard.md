# Admin dashboard

Path: `/dashboard`. Arabic and English interface. Roles: owner, editor (content only), sales (leads and bookings only), partner (own bookings only, later).

## Home

Today at a glance: new leads, unanswered WhatsApp chats, bookings for the next 7 days, revenue this month, organic clicks versus last week, pages with indexing problems, content due for refresh.

## Sales

| Screen | What it does |
|---|---|
| Leads | Pipeline board: new, contacted, quoted, won, lost. Each lead shows its source page, section, UTM, and the WhatsApp thread. |
| Tailor-made requests | Requests from "plan your trip", with a quote builder that sends the offer by WhatsApp and email. |
| Bookings | List and calendar. Status: pending, confirmed, handed to partner, completed, cancelled. Voucher PDF. |
| Customers | Profile, past trips, consent, notes. |
| Partners | Operators, net rates per tour and tier, monthly settlement report. |

## WhatsApp (Hena)

| Screen | What it does |
|---|---|
| Inbox | Conversations mirrored from Hena for this workspace, linked to the lead or booking. Reply from here or open in Hena. |
| Automations | Which template is sent for each event: enquiry received, booking confirmed, day-before reminder, review request. Per language. |
| Templates | Approved templates read from Hena, with a preview and the variables each one takes. |
| Message log | Every message sent by the site, its status (queued, sent, delivered, read, failed) and the event that caused it. |
| Connection | API key status, webhook health, last event received. |

## Catalog

| Screen | What it does |
|---|---|
| Tours | Editor per section: title, slug, summary, itinerary steps, inclusions, pickup, tiers, group price table, add-ons, gallery, FAQ, related tours. |
| Packages | Day-by-day builder, hotels by tier, price by season. |
| Destinations and categories | Hub pages and their intro copy. |
| Attractions | Facts that change: ticket prices, opening hours, last verified date and source. |
| Guides | Guide profiles, languages. |
| Pricing | One US dollar price list: tiers, group sizes, seasonal rules. |
| Availability | Blocked dates, cut-off time. |
| Reviews | Moderate, reply, mark as verified booking, import from TripAdvisor or Google with the source shown. |

## Content

| Screen | What it does |
|---|---|
| Articles | Guide and history articles. Rich editor, short answer box, FAQ, sources, primary call to action (the tour this article sells). |
| Translations | Side-by-side view of an entity across sections; shows what is missing or out of date. |
| Content queue | Titles planned, briefs, drafts waiting for review, schedule. |
| Calls to action | Reusable blocks, with clicks and conversions per block. |
| Media | Library with required alt text per language. |

## SEO

| Screen | What it does | From alkottab |
|---|---|---|
| Overview | Clicks, impressions, CTR, position by section and page type. | improved |
| Opportunities | Search Console queries scored and labelled create, refresh or monitor. | ported |
| Keyword map | Each target keyword, its volume and difficulty, and the one page that owns it. Flags two pages competing for one keyword. | new |
| Page audit | Per page: title and description length, one H1, canonical, hreflang pairs, structured data validity, internal links in and out, word count, image alt. | extended |
| Index status | Indexed, crawled not indexed, discovered not indexed, with last crawl date. | ported |
| Content decay | Pages that lost 30% or more of their clicks, with a one-click refresh task. | ported |
| Internal links | Suggested links from older pages to a new one; orphan pages. | ported |
| Redirects | Create, edit, and see hits; automatic on slug change. | new |
| AI visibility | Whether answer engines mention the brand for a set of prompts. | ported |
| Structured data | Preview the JSON-LD of any page. | new |
| Sitemaps and indexing | Sitemap files, last IndexNow push, Search Console submit status. | ported |

## Workspace

| Screen | What it does | API |
|---|---|---|
| Notebook | Notes in categories (general, SEO, content, partners, pricing, integrations, bookings, ideas), with tags, search and pinning. Each note has a switch for whether the assistant may read it. | built: `/api/admin/notes` |
| Booking platforms | One row per tour per platform (Viator, Booking.com, GetYourGuide, Expedia): status (draft, submitted, live, paused, rejected), link, platform id, commission, last checked, notes. A summary grid shows the count per platform and status. | built: `/api/admin/integrations` |
| Calendar | Month and week views of every booking from every source. Each day shows guests and where the bookings came from; a package spans its days; cancelled bookings are greyed and not counted. | built: `/api/admin/bookings/calendar` |
| Assistant | Ask about the business in plain words. A side panel shows what the assistant was given. | groundwork: `/api/admin/assistant` |

The four APIs above exist and are tested. Their screens are not built yet.

## Analytics

Funnel per page type (view, booking box opened, enquiry sent, booking confirmed), revenue by source and section, top landing pages by revenue, call-to-action performance.

## Settings

Site sections (enable `de`, `ru`, `eg`), brand, operator line in the footer, integrations (Hena, Search Console, Bing, Yandex, payment), team and roles, audit log.

## Build order

0. Notebook, Booking platforms, Calendar (APIs done; screens next).
1. Auth, Tours, Destinations, Attractions, Media.
2. Leads, Bookings, WhatsApp automations and message log.
3. Articles, Translations, Redirects, Page audit, Sitemaps.
4. Opportunities, Index status, Decay, Internal links, Keyword map.
5. Packages, Pricing rules, Partners, Reviews.
6. Analytics, Content queue, AI visibility.

## Built so far (2026-12-22)

Screens under `/dashboard`: overview, requests, calendar, tours, places, content, notebook, booking platforms,
assistant, and sign-in. Content is read-only: it lists every article and itinerary the site publishes with its
languages, source count and linked tour (`web/lib/dashboard/content-rows.ts`), until the article editor exists. Arabic (right to
left) is the default and English is one click away in the account menu.

| Need | Library | Why this one |
|---|---|---|
| Dialogs, menus, tooltips | Radix primitives | Focus trap, Escape, screen-reader roles done correctly; no styling imposed |
| Motion | `motion` | Sidebar width, the gliding active-link highlight, dialog and sheet springs, month slide |
| Server data | TanStack Query | Caching, refetch after a change, loading and error states in one place |
| Forms | react-hook-form + zod | The same kind of schema the API validates with |
| Toasts | sonner | Confirms a save or a delete, says plainly when one failed |
| Icons | lucide-react | One icon per import, so only the used ones ship |

How it is put together:

- `components/dashboard/ui/` holds the shared pieces (button, dialog, field, badges, empty and error states). A screen
  never styles its own dialog.
- Each screen has a folder: a screen file that wires data to parts, and one file per part (form, card, grid).
- `use-resource.ts` gives every screen the same save and delete behaviour.
- A dialog is a centred pop-up on a wide screen and a bottom sheet on a phone; the day panel is a side sheet. The
  sidebar collapses to icons on a wide screen and becomes a drawer on a phone.
- The browser never holds the API token: sign-in stores it in an httpOnly cookie and every call goes through
  `/dashboard/api/proxy`.
- Motion follows the person's action only, and stops when the device asks for reduced motion.

Preview without a database: `ADMIN_TOKEN=<32+ characters> pnpm --filter @siyaha/api dev:memory`, then start `web` with
`API_INTERNAL_URL` pointing at it. Sign-in is still the single admin token; real accounts come with the auth module.

### Tours (2026-12-22)

`/dashboard/tours` lists the catalogue and edits a tour in a side sheet, one language at a time: reference, title,
slug, status, length, guide languages, the "from" price in US dollars, summary, pickup, and the day hour by hour
(add, remove and retime stops). The API module is `api/src/modules/catalog`: a tour's reference and its slug within a
section are unique, itinerary times must run in order, and the price is whole US cents.

Known gaps, in the order to close them:

1. Publishing is a build step, not instant. `pnpm sync:catalog` (with `CATALOG_API_URL` set) copies the published
   tours from `GET /api/public/tours` into `web/lib/content/generated/tours.json`, and the next `pnpm build` makes the
   pages from them, so they stay static. With that file empty the site uses the sample content. A deploy hook that
   runs both after a tour is published is not built yet. `pnpm import:seed-tours` loads the sample tours into the
   catalogue once (`--publish` to publish them). Packages and articles still come from the sample content only.
2. The tour form does not edit questions, categories or attractions yet; it keeps whatever a tour already has.
   Highlights and the included and excluded lists are edited one item per line.
3. A price cannot be cleared once set, only changed.
4. `catalog.mongo.ts` follows the tested in-memory behaviour but has not run against a real MongoDB.

### Places (2026-12-22)

`/dashboard/places` edits the attractions: name, page title, slug and description per language, the point on the map,
the themed maps it appears on, and its sources (`name | https link`, one per line). A row says when a place has no
point or no source. The API is `api/src/modules/catalog/attractions.*`: both coordinates or neither, https sources
only, unique reference and slug. Published places are synced to the site by the same `pnpm sync:catalog` as tours. The catalogue holds a place's name,
summary, point, themes and sources; the long text of a place page (body, facts, questions) stays in the site's content
and is joined on by id. The sync refuses to run when a published tour visits a place that is not published.
`pnpm import:seed-places` loads the sample places once.

Not built yet: packages and articles editors, SEO screens, payments, WhatsApp inbox link, accounts and
roles.

## Settings (added 2026-12-23)

`/dashboard/settings` is where the owner sets the identity and the contact details, without a developer:

- **Brand name** in English and Arabic. It feeds the header, page titles, structured data and the share image.
- **Identity colours**: seven tokens (`ink`, `paper`, `canvas`, `line`, `muted`, `accent`, `gold`). No page names a
  colour; every one reads these tokens. The screen draws a live preview and shows the contrast of each pair the site
  puts text on. A set that falls under 4.5 cannot be saved.
- **Contact**: WhatsApp number (it powers the booking buttons), email and an optional licence line for the footer.

How a change reaches the site: the screen saves to the API (`api/src/modules/settings`, `PUT /api/admin/settings`),
`pnpm sync:catalog` copies the saved values into `web/lib/content/generated/settings.json`, and the next build prints
them (`web/lib/settings.ts`: names through `BRAND`, colours as CSS variables in the public layout). In the repository
that file stays `{}`, which means "the defaults". Pages stay static, so a change shows after a sync and a rebuild.
