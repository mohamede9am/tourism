# Articles, photos, packages, SEO and AI writing

Built 2026-12-23. The article, SEO and AI parts started from Hena's and were reworked for this site.

## How a change reaches the site

1. The dashboard saves to the API. A live article keeps being checked: one with an error cannot be published.
2. "Publish the site" calls `DEPLOY_HOOK_URL`. The host then runs `pnpm sync:catalog && pnpm build` with
   `CATALOG_API_URL` set.
3. The sync writes `web/lib/content/generated/`. The site joins it to its own content by id
   (`web/lib/content/merge.ts`, `dates.ts`, `photo-library.ts`).

Public pages stay static, so nothing a visitor opens waits for the API.

**First run:** press "Copy the site's content" on the Articles screen. It copies the tours, places, packages and
articles the site ships with. Pressing it again changes nothing that is already there. Checked on 2026-12-23: a site
built from the copied content has the same text and markup on all 200 pages and sitemap files as one built without it.

Rules the join keeps:

- The dashboard's version of an id wins; a new id is added.
- An article or package that was live and is archived or sent back to draft leaves the site.
- An item that was only copied keeps its old date, so the sitemap reports real changes only.
- Lists keep the site's own order, with new items last.

## Articles

`api/src/modules/content`, screens in `web/components/dashboard/articles`.

- Text is plain paragraphs with links written `[[tour:id|words]]`. No HTML is stored.
- `checkArticle` in `@siyaha/seo-core` is the one list of checks. The editor runs it while typing and the API runs it
  again before publishing (422 `article_not_ready`). Errors block: no tour to sell, no description, no direct answer,
  no source. Advice does not: length, keyword, links, a number in a figure that the text does not mention.
- The editor names another article that already answers the same search.
- An address change on a published page adds a redirect. An article that was ever public is archived, not deleted.

## Photos

`api/src/modules/media`. A photo is at least 900 px wide and at most 15 MB, stored as WebP at four widths, with the
camera's hidden data removed. A description in both languages is required. Where it came from is kept for us and never
sent to the site. Files live in `MEDIA_DIR`, which must be on a disk that survives releases and is backed up.

## SEO

`api/src/modules/seo`. One screen with five parts:

| Part | What it does |
|---|---|
| Search | Clicks and searches against the 28 days before, and each search labelled write, refresh, improve or watch |
| Pages to refresh | Pages that lost 30% or more of their clicks, and pages of ours that compete for one search |
| Indexing | What Google says about each page; announces the sitemap and IndexNow |
| Page audit | Reads every page in the sitemap. Needs no key |
| Connection | Google sign-in, or a service account |

The permission Google gives is stored encrypted with `SECRETS_KEY`; no password is ever seen. The callback address to
allow in Google Cloud is `<WEB_ORIGIN>/dashboard/google`.

## Redirects

`api/src/modules/redirects`. Always one hop, no loops, own addresses only. The site answers 308 from
`web/middleware.ts`.

## AI writing

`api/src/modules/writer`, with Gemini.

1. Research with Google search first. Only facts that came with a real source address are kept, numbered.
2. Outline, sections, questions and a figure are written from those facts.
3. A number that is not in the facts is sent back once; if it stays, the editor shows a warning.
4. The result is always a draft. Nothing a model wrote is published without a person.

It also translates an article (and compares its numbers with the original) and suggests titles and descriptions. It
stops when the month's estimated cost reaches `AI_MONTHLY_BUDGET_CENTS`. No customer data is sent.

## Not yet tried against the real thing

Gemini, Search Console and Google sign-in, IndexNow, a deploy hook, and MongoDB were tested with stand-ins. Try each
one once on staging before relying on it. `*.mongo.ts` follows the tested in-memory behaviour.

## Not built yet

Accounts and roles with an edit log: everyone who signs in today has the same single token.
