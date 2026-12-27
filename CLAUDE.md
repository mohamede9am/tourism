# Siyaha: how Claude works in this repo

Start with `README.md`, then `docs/engineering/01-architecture.md`.

## Who you work with

The owner is a marketer and former developer. Reply in Egyptian Arabic. Code, commits and engineering docs in English; strategy docs in Arabic.
"Siyaha" is a working name: keep the brand name in one config place and never hard-code it in pages.

## Rules

1. Every public URL is built with `pathFor` from `@siyaha/seo-core`. Never write a path by hand.
2. Anything indexable is published through the SEO publish pipeline and must pass `auditPage` with no error.
3. An article without a primary call to action is not published.
4. No invented numbers: ratings, review counts, prices, opening hours and historical facts come from real data with a source.
5. Money is an integer in US cents. Every section prices in US dollars; there is no other currency anywhere on the site.
6. A translation exists only when it is written and published; hreflang lists real pages only.
7. WhatsApp goes through Hena's public API only (`api/src/modules/messaging`, `docs/engineering/03-hena-integration.md`),
   and only to someone who agreed to it on that booking. A new message is a new rule in `due.ts`, never a call from
   the code that changed the booking.
8. Modules import each other through `index.ts`; layers are routes > controllers > services > repositories > models.
9. Limits enforced by ESLint and Prettier: a file is at most 300 lines, a function 50 lines (150 for a `.tsx` component), a line 120 characters, 3 parameters, complexity 10, depth 3; no `any`, no `console`. A file that grows past a limit is split, not excused.
11. SOLID in practice: one job per file; new page types, sections and figure types are added to a registry (`routes.ts`, `sections.ts`, `components/infographics/index.tsx`) without editing the pages that use them; pages depend on `lib/content/repository.ts`, never on where content is stored.
12. Performance: public pages are server components; a client component needs a reason. A heavy library is loaded on demand and only on pages that use it. First-load JavaScript of a public page stays under 130 kB.
13. History and guide articles carry figures (`Infographic` blocks). Every number in a figure is covered by a source listed on the page. The full rules are in `docs/content/01-history-style-guide.md`.
14. A story (`components/story`) fills the screen and moves with the scroll: phones first, GSAP fetched on the first
    scroll, the reader's scroll never taken over, a still version for reduced motion, and only facts its article sources
    (`web/test/stories.test.ts` checks the numbers). The camera moves by a written-out transform, not `svgOrigin`.
15. The visitor's trip is theirs: no page numbers their days, fixes an order or offers only ready-made lengths. The
    trip builder (`components/trip`, rules in `lib/trip.ts`) takes any stay and any places; a tour's hours are an
    example and say so.
16. The home page's opening (`components/opening`) is the one place that fetches GSAP before a scroll: behind its
    loader, once a visit, for at most 3.2 seconds. Links to a part of the same page use `Link`, not `<a href="#…">`,
    or the browser's back button breaks.
17. Every page opens through `PageShell`'s `intro`: a drawn scene (`lib/scenes.ts`) or a photo of the place, with the
    page's only `h1`. Links to pages are cards (`components/link-cards.tsx`), and a tour, plan or place leads into the
    trip builder with its places in it (`lib/trip-link.ts`). One type family, Alexandria, for both languages.
18. English is the main language (owner, 2026-12-23): it is designed and checked first, and `/` opens it.
19. Every page is listed once, in `lib/navigation.ts`; the header, the phone's menu and the footer read it. The header
    never leaves the window. Content waiting for its scroll animation may move but is never invisible.
20. Drawings and real photos go together. Photos of people (`images-people.ts`) are of the city, never presented as our
    team, and never stand beside a story of Islamic history.
21. The dashboard's version of an article, package, tour or place wins over `lib/content/seed` by id. A new field on
    one of them is added to the API schema, the import and the sync together, or copying the site's content loses it.
22. A page's opening leaves room for the page: on a phone a drawn one stays under about half the screen. The main action
    of a tour, package or contact page is on the first screen, and is counted (`data-measure`, `lib/measure.ts`).
23. Radix is the only headless library, in the dashboard only (ADR 0002).
24. A new area under `/api/admin` gets a line in `accounts/permissions.ts` (without one, only the owner may use it) and
    its name in `web/lib/dashboard/areas.ts` and a menu item with `needs` in `components/dashboard/nav.ts`. The log of changes keeps field names, never values.
25. A text is chosen by language only through `inLanguage` in `web/lib/language.ts`, and an index page exists in a section
    only when it lists something (`lib/section-pages.ts`). German lives in `lib/german` and `seed/german-*.ts`: a fact
    changed in English is changed there too. It stays off until a German speaker has read it
    (`docs/engineering/13-languages.md`).
26. The customer pays us and we pay the partner (owner, 2026-12-25). What the partner charges lives in `modules/partner`
    and is the owner's alone: it never reaches a public route, another role, or the file sent to the partner
    (`docs/engineering/14-partner-account.md`).
27. A tour's levels sit over its price list (`levels` on the schedule): the first is the list, each next one adds per
    person. No level is chosen for the visitor, and a level lists only what the partner confirms every time.
28. A booking platform sells only through `modules/channels`, in the same turn as the checkout, and only a tour whose
    listing is switched to sell from our calendar (`docs/engineering/15-channels.md`). Its log never holds a customer.
29. The change between pages belongs to `components/motion/page-transitions.tsx` alone; no page or link adds its own.
    A figure takes its colours from the theme variables, so it works on both grounds in `infographics/figures.css`.
30. The audio guide (`components/audio`, `lib/content/seed/audio`): a stop has one chapter for each scene of the story it
    moves, only facts and numbers its articles give, and a page whose first screen is the player. Its voice is recorded
    by `scripts/audio/narrate.py`; changing a sentence means recording it again (`docs/engineering/16-audio-guide.md`).
10. `pnpm verify` and `pnpm build` pass before any commit.

## Open decisions for the owner

- Final brand name and domain.
- Whether the operating partner and licence number appear in the footer.
- Net rates from the partner. The selling prices are set (owner, 2026-12-27) in `web/lib/content/seed/prices.ts` and are
  checked against them before online booking opens; until then a tour shows its price and is agreed in the chat.
