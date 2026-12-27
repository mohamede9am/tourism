// Sends the selling prices in web/lib/content/seed/prices.ts to the dashboard, with the levels and the extras.
// A tour that already has a price list there is skipped, so nothing the team typed is lost. It never opens a tour for
// online booking: that is switched on by hand, once the partner has confirmed the price and what each level has.
//   CATALOG_API_URL=http://localhost:5000 ADMIN_TOKEN=... pnpm import:seed-prices
import process from 'node:process';
import { sellingExtras, sellingPrices } from '../web/lib/content/seed/prices';
import { tours } from '../web/lib/content/seed/tours';

const base = (process.env.CATALOG_API_URL ?? '').replace(/\/+$/, '');
const token = process.env.ADMIN_TOKEN ?? '';
if (!base || !token) throw new Error('Set CATALOG_API_URL and ADMIN_TOKEN');
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

const call = async (path: string, init: RequestInit = {}) => {
  const response = await fetch(`${base}/api/admin/availability/${path}`, { ...init, headers });
  if (!response.ok) throw new Error(`"${path}" was refused with ${response.status}: ${await response.text()}`);
  return response.json();
};

const extras = Object.entries(sellingExtras).map(([id, extra]) => ({ id, ...extra }));
let written = 0;
let skipped = 0;
for (const [ref, { priceTiers, maxPartySize, childPercent, levels }] of Object.entries(sellingPrices)) {
  const schedule = await call(ref);
  if (schedule.priceTiers.length > 0) {
    skipped += 1;
    continue;
  }
  // The day starts when the tour's own schedule says it does.
  const startTime = tours.find(({ id }) => id === ref)?.t.en?.itinerary[0]?.time ?? schedule.startTime;
  const offer = { startTime, priceTiers, maxPartySize, childPercent, extras };
  // The dashboard holds English and Arabic; the API leaves out the German words, which stay with the site.
  const body = JSON.stringify({ ...schedule, ...offer, levels, enabled: false });
  await call(ref, { method: 'PUT', body });
  written += 1;
}
process.stdout.write(`Wrote ${written} price list(s), closed for online booking; skipped ${skipped} already filled.\n`);
