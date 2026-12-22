// Sends the sample tours in web/lib/content/seed to the catalogue API, as drafts unless --publish is given.
// A tour whose reference already exists is skipped, so the script can be run again safely.
//   CATALOG_API_URL=http://localhost:5000 ADMIN_TOKEN=... pnpm import:seed-tours [--publish]
import process from 'node:process';
import { tours } from '../web/lib/content/seed/tours';

const base = (process.env.CATALOG_API_URL ?? '').replace(/\/+$/, '');
const token = process.env.ADMIN_TOKEN ?? '';
if (!base || !token) throw new Error('Set CATALOG_API_URL and ADMIN_TOKEN');
const status = process.argv.includes('--publish') ? 'published' : 'draft';

let created = 0;
let skipped = 0;
for (const tour of tours) {
  const response = await fetch(`${base}/api/admin/catalog/tours`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ref: tour.id,
      status,
      destinationId: tour.destinationId,
      durationHours: tour.durationHours,
      guideLanguages: tour.guideLanguages,
      ...(tour.fromPriceMinor === undefined ? {} : { fromPriceMinor: tour.fromPriceMinor }),
      categoryIds: tour.categoryIds,
      attractionIds: tour.attractionIds,
      texts: tour.t,
    }),
  });
  if (response.status === 201) created += 1;
  else if (response.status === 409) skipped += 1;
  else throw new Error(`"${tour.id}" was refused with ${response.status}: ${await response.text()}`);
}
process.stdout.write(`Created ${created} tour(s) as ${status}; skipped ${skipped} that already exist.\n`);
