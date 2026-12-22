// Sends the sample places in web/lib/content/seed to the catalogue API, as drafts unless --publish is given.
// A place whose reference already exists is skipped, so the script can be run again safely.
//   CATALOG_API_URL=http://localhost:5000 ADMIN_TOKEN=... pnpm import:seed-places [--publish]
import process from 'node:process';
import { attractions } from '../web/lib/content/seed/places';

const base = (process.env.CATALOG_API_URL ?? '').replace(/\/+$/, '');
const token = process.env.ADMIN_TOKEN ?? '';
if (!base || !token) throw new Error('Set CATALOG_API_URL and ADMIN_TOKEN');
const status = process.argv.includes('--publish') ? 'published' : 'draft';

let created = 0;
let skipped = 0;
for (const place of attractions) {
  const texts = Object.fromEntries(
    Object.entries(place.t).map(([section, text]) => [
      section,
      { slug: text.slug, name: text.name, title: text.title, summary: text.summary },
    ]),
  );
  const response = await fetch(`${base}/api/admin/catalog/attractions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ref: place.id,
      status,
      ...(place.latitude === undefined ? {} : { latitude: place.latitude, longitude: place.longitude }),
      themeIds: place.themeIds,
      // The catalogue keeps one list of sources per place; the sample content repeats the same list per language.
      sources: Object.values(place.sources)[0] ?? [],
      texts,
    }),
  });
  if (response.status === 201) created += 1;
  else if (response.status === 409) skipped += 1;
  else throw new Error(`"${place.id}" was refused with ${response.status}: ${await response.text()}`);
}
process.stdout.write(`Created ${created} place(s) as ${status}; skipped ${skipped} that already exist.\n`);
