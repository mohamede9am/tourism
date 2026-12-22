# ADR 0001: stack, and what is reused from alkottab and Hena

Date: 2026-12-22. Status: accepted, reversible before the first deploy.

## Decision

1. Custom build, not WordPress and not a headless CMS: Next.js for the site and the dashboard, Express + Mongoose + TypeScript strict for the API.
2. Hena's engineering rules are the standard (modules with boundaries, layers, tested, no file over 300 lines).
3. alkottab's SEO system is ported, not copied: rewritten in TypeScript, with the academy-specific rules removed.
4. SEO rules that need no database live in `packages/seo-core`, a pure package with tests, so one rule serves the site, the API and the audit script.
5. WhatsApp goes through Hena's public API only.

## Why

- The owner wants a strong custom dashboard and an SEO system he already trusts from alkottab.
- alkottab's API is JavaScript without module boundaries; Hena's layout is the stricter and newer of the two.
- Five site sections with translation tracking is easier to own in our schema than to bend a CMS to.

## Alternatives rejected

- Payload CMS (suggested earlier in planning): faster editor out of the box, but the SEO operations screens, leads, bookings and Hena link would still be custom, and two admin systems would result.
- Cloning alkottab like hudhud did: it would bring the whole academy domain along.

## Decisions taken inside this one (owner can reverse)

- Section path names stay English in every language; only entity slugs are localised.
- Arabic slugs stay in Arabic script; Russian slugs are transliterated.
- `x-default` is English.
- The first section segment is called `section`, not `locale`, because `eg` and `ar` share a language and differ in market.
- One currency: every section prices in US dollars (owner, 2026-12-22).
