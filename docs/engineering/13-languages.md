# Languages

A section (`/en`, `/ar`, `/de`) is a market; its language comes from `web/lib/language.ts`. That file is the only place
that chooses a text by language (`inLanguage`). A text that is not written yet shows the English one, never an empty
space.

## German (written 24 December 2026, waiting for a German speaker)

| What | Where |
| ---- | ----- |
| Interface, trip builder, booking, assistant, opening | `web/lib/german/*.ts` |
| Photo descriptions | `web/lib/german/photos.ts`, by file |
| Tours, package, itineraries | `web/lib/content/seed/german-tours.ts` |
| 15 places | `web/lib/content/seed/german-places-*.ts` |
| 3 guides | `web/lib/content/seed/german-guides.ts` |
| Destination, categories, maps, topic, fixed pages | `web/lib/content/seed/german-pages.ts` |

The texts are joined on by id in `web/lib/content/german.ts`, after the dashboard's version of an item is chosen, so
copying the site's content into the dashboard does not lose them. German typed in the dashboard would win, but the
dashboard's forms hold English and Arabic only today.

**If an English fact changes in the dashboard, the German page does not follow.** Change the German file with it.

- The section is off in production: `LAUNCH_SECTIONS` is `en, ar`. It opens with `ENABLED_SECTIONS=en,ar,de`.
- The safety and visa guides are not translations. They are written for a German passport from the Auswärtiges Amt's
  page, read in its version of 21 December 2026.
- There is no history article in German, so the history index, its link in the menu and the stories on the home page do
  not exist there.
- Booking messages on WhatsApp go out in English to a German customer: the templates exist in English and Arabic.

## A page exists only when it has something to show

`web/lib/section-pages.ts` answers whether an index page exists in a section. The menu, the sitemaps, hreflang and the
home page ask it, so the first German history article brings its index with it and no list has to be edited.

## Adding a language

1. Its words in `web/lib/<language>/` and one entry for it in `LANGUAGES` and in each `inLanguage` call that lacks it.
2. Its content by id, joined on as German is.
3. A test like `web/test/german.test.ts`: the same number of parts as the English, the same numbers, no link to an
   article that is not written, every blank (`{count}`) kept.
4. Its stop words and stems for the assistant (`web/lib/assistant/words-german.ts`).
5. `ENABLED_SECTIONS=… pnpm build && pnpm -s audit:site`, then the pages on a phone and a desktop.
