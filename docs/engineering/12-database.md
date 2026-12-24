# The database

MongoDB 7 through Mongoose. One interface per module, two implementations: `*.memory.ts` for previews and quick tests,
`*.mongo.ts` for real. `entrypoints/stores.memory.ts` and `stores.mongo.ts` list them; a new store goes in both.

## Running the tests on a real database

    docker run -d --name siyaha-mongo -p 27018:27017 mongo:7
    TEST_MONGO_URL='mongodb://localhost:27018/' pnpm --filter @siyaha/api test

The same suite runs, each file on a database of its own that is dropped at the end, plus `test/mongo.test.ts`, which
asks what only a database can answer. CI runs both. Never point `TEST_MONGO_URL` at a server with real data.

## Rules

- **Indexes** are declared beside the schema, always with a name, and built when the API starts. If one cannot be built
  (two articles already share an address, say) the API does not start and says why.
- **A list is sorted by something no two records share**: every sort ends with `_id`. Without it, records with the same
  date can appear on two pages or on none.
- **Taking the last place** goes through `bookings.inTurn(day, work)`: counting and writing happen one visitor at a time
  for a tour's day, across every API process. Comparing times is not enough, because two servers' clocks differ.
- A payment moves state with one conditional write (`payments.move`), so of two webhooks only one counts.
- Collections that empty themselves: sessions, booking turns, the log (a year), visitor questions (180 days), counts.

## What the first trial found (24 Dec 2026)

All 21 stores were run on MongoDB 7. Fixed: the last place of a day could be sold twice with two servers; lists could
repeat or skip records that share a date; in production no index would have been built at all. The site's content was
then copied in through the dashboard, the API killed and started again, and the site built from the database: 190 pages,
no difference from the originals.

## Before going live

- Backups: a daily `mongodump` kept off the server, and one restore tried, or a hosted MongoDB that does both. Not set up.
- A database user that can reach only this database, and no port open to the internet.
