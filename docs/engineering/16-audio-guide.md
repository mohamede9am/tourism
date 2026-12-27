# The audio guide

Free recordings made for standing in front of a place. `/audio-guide` lists the stops; a stop's page is its player, with
everything the voice says written under it.

## What a stop is

- Words: `web/lib/content/seed/audio/<stop>.ts`, in chapters of short sentences. `say` holds the spoken form where the
  written one would be read wrongly (numbers and dates are always given to the voice in words).
- Picture: an existing scroll story (`web/components/story`). A stop has one chapter for each scene, and the recording
  moves the story's timeline in place of the scroll. The page opens on the finished picture; the sentence marked `rewind`
  runs it back to the first scene.
- Facts: only what the articles in `articleIds` already say with a source. `web/test/audio.test.ts` checks every number.
- Recording: `web/public/audio/<stop>.<language>.mp3`, and when each sentence starts in `web/lib/audio/recordings.json`.

A stop exists in a language only when it is both written and recorded there; the menu, sitemap and hreflang follow.

## Recording

`scripts/audio/narrate.py` says how to run it. The models are downloaded, not committed. It writes the mp3 files, the
times, and a mark of the content into each address, so files can be cached for a year.

| Language | Voice                   | Licence                                                                     |
| -------- | ----------------------- | --------------------------------------------------------------------------- |
| English  | Kokoro 82M, `af_heart`  | Apache 2.0                                                                  |
| Arabic   | Supertonic 3, voice `M5` | OpenRAIL-M: what it says may be used and sold; say that a computer made it |

The page says that the voice is made by a computer. That line stays while it is true.

A person's recording replaces a file as it is: save it under the same name, put its own sentence starts in
`recordings.json`, and change the mark after `?v=`.

## Without internet

"Save for no internet" keeps the page, its scripts, its fonts and its recording in the browser's cache, and
`web/public/offline.js` answers from it. That file touches nothing the visitor did not save. A page is asked from the
network first, for four seconds. An iPhone may clear a saved stop after a week without a visit.

## Measuring

The first press of play on a page counts once as `audio_play`, beside the other counts in the dashboard's Results.

## Not built

Selling a stop or a bundle: every stop is free. It needs the domain, a payment account and a decision on price.
