# The audio guide

Free recordings made for standing in front of a place. `/audio-guide` lists the stops; a stop's page is its player, with
everything the voice says written under it.

## What a stop is

- Words: `web/lib/content/seed/audio/<stop>.ts`, in chapters of short sentences. `say` holds what the voice
  says where that differs from the page (numbers and dates are always given to the voice in words).
- Picture: an existing scroll story (`web/components/story`). A stop has one chapter for each scene, and the recording
  moves the story's timeline in place of the scroll. The page opens on the finished picture; the sentence marked `rewind`
  runs it back to the first scene.
- Facts: only what the articles in `articleIds` already say with a source. `web/test/audio.test.ts` checks every number.
- Recording: `web/public/audio/<stop>.<language>.mp3`, and when each sentence starts in `web/lib/audio/recordings.json`.

A stop exists in a language only when it is both written and recorded there; the menu, sitemap and hreflang follow.

## Recording

A stop is mixed from its sentences, one file for each. `scripts/audio/arabic.py` says the Arabic ones and
`scripts/audio/narrate.py` says the English ones, mixes both languages, and writes the mp3 files, the times and a mark of
the content into each address, so files can be cached for a year. Each script says how to run it. The models are
downloaded, not committed.

| Language | Voice                                             | Licence    |
| -------- | ------------------------------------------------- | ---------- |
| English  | Kokoro 82M, `af_heart`                            | Apache 2.0 |
| Arabic   | VoxCPM2, a guide's voice kept in `scripts/audio/voice` | Apache 2.0 |

- Arabic is written in the standard language and told in Egyptian (`say`). The owner refused the first voice, a small
  model reading the standard text (2026-12-27); this one is for now, until there is an ElevenLabs account (2026-12-29).
- The guide's voice was designed with the model from a description. It is nobody's own voice, and it must stay so:
  a real person's voice is used only when that person recorded it for us.
- Transcribing a clip and comparing it with its text finds a wrong word, not an ugly one. A person listens before a stop
  is called finished. Names are the weak point: `خوفُوو` is written so in `say` because `خوفو` came out clipped.

The page says that the voice is made by a computer. That line stays while it is true.

To change the voice, put its files in the clips folder under the same names and run `narrate.py` again. Nothing else
changes, whether they come from ElevenLabs or from a person.

## Without internet

"Save for no internet" keeps the page, its scripts, its fonts and its recording in the browser's cache, and
`web/public/offline.js` answers from it. That file touches nothing the visitor did not save. A page is asked from the
network first, for four seconds. An iPhone may clear a saved stop after a week without a visit.

## Measuring

The first press of play on a page counts once as `audio_play`, beside the other counts in the dashboard's Results.

## Not built

Selling a stop or a bundle: every stop is free. It needs the domain, a payment account and a decision on price.
