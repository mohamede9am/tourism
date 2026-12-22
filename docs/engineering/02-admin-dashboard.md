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
