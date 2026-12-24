import { buildApp } from '../app';
import { createLogger } from '../infra/logger';
import { memoryContent } from './memory-content';
import { PREVIEW_ENV, previewProviderHttp } from './preview-payments';
import { MemorySchedulesRepository } from '../modules/availability';
import { MemoryBookingsRepository } from '../modules/bookings';
import { MemoryAttractionsRepository, MemoryToursRepository } from '../modules/catalog';
import { MemoryListingsRepository } from '../modules/integrations';
import { MemoryLeadsRepository } from '../modules/leads';
import { MemoryMeasureStore } from '../modules/measure';
import { MemoryPaymentsRepository, providerStatuses, readPaymentsConfig } from '../modules/payments';
import { MemoryQuestionsRepository } from '../modules/questions';
import { MemoryReviewsRepository } from '../modules/reviews';
import { MemorySettingsRepository } from '../modules/settings';
import { MemoryNotesRepository } from '../modules/notes';

/**
 * The API with nothing saved to disk: for previewing the dashboard on a machine with no database. Everything is lost
 * when the process stops. Never used in production; the real entry point is `api.ts`.
 */
const adminToken = process.env.ADMIN_TOKEN ?? '';
if (adminToken.length < 32) throw new Error('Set ADMIN_TOKEN to at least 32 characters');
const port = Number(process.env.PORT ?? 5000);
const logger = createLogger('info');
// With PREVIEW_PAYMENTS=1 a pretend Stripe stands in, so booking can be tried end to end without any key.
const preview = process.env.PREVIEW_PAYMENTS === '1';
const paymentEnv = preview ? { ...process.env, ...PREVIEW_ENV } : process.env;

buildApp({
  logger,
  adminToken,
  ...memoryContent(process.env.WEB_ORIGIN ?? 'http://localhost:3000', process.env),
  webOrigin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
  notes: new MemoryNotesRepository(),
  listings: new MemoryListingsRepository(),
  bookings: new MemoryBookingsRepository(),
  tours: new MemoryToursRepository(),
  attractions: new MemoryAttractionsRepository(),
  leads: new MemoryLeadsRepository(),
  measure: new MemoryMeasureStore(),
  settings: new MemorySettingsRepository(),
  schedules: new MemorySchedulesRepository(),
  payments: new MemoryPaymentsRepository(),
  reviews: new MemoryReviewsRepository(),
  questions: new MemoryQuestionsRepository(),
  paymentsConfig: readPaymentsConfig(paymentEnv, {
    webOrigin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
    apiPublicUrl: process.env.API_PUBLIC_URL ?? `http://localhost:${port}`,
  }),
  providerStatuses: providerStatuses(paymentEnv),
  ...(preview ? { providerHttp: previewProviderHttp() } : {}),
  assistantModel: null,
}).listen(port, () => logger.info({ port }, 'Preview API listening (in-memory storage)'));
