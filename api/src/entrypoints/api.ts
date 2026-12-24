import { buildApp } from '../app';
import { connectMongo, disconnectMongo } from '../db/mongo';
import { readContentConfig } from '../infra/content-config';
import { loadEnv } from '../infra/env';
import { createLogger } from '../infra/logger';
import { MongoAccountsRepository } from '../modules/accounts/accounts.mongo';
import { MongoAuditStore } from '../modules/audit/audit.mongo';
import { MongoSchedulesRepository } from '../modules/availability/availability.mongo';
import { MongoBookingsRepository } from '../modules/bookings/bookings.mongo';
import { MongoAttractionsRepository } from '../modules/catalog/attractions.mongo';
import { MongoToursRepository } from '../modules/catalog/catalog.mongo';
import { MongoPackagesRepository } from '../modules/catalog/packages.mongo';
import { MongoArticlesRepository } from '../modules/content/article.mongo';
import { MongoListingsRepository } from '../modules/integrations/integrations.mongo';
import { MongoMeasureStore } from '../modules/measure/measure.mongo';
import { MongoLeadsRepository } from '../modules/leads/leads.mongo';
import { DiskMediaStore } from '../modules/media';
import { MongoMediaRepository } from '../modules/media/media.mongo';
import { MongoNotesRepository } from '../modules/notes/notes.mongo';
import { providerStatuses, readPaymentsConfig } from '../modules/payments';
import { MongoPaymentsRepository } from '../modules/payments/payments.mongo';
import { MongoPublishingStore } from '../modules/publishing/publishing.mongo';
import { MongoQuestionsRepository } from '../modules/questions/questions.mongo';
import { MongoRedirectsRepository } from '../modules/redirects/redirects.mongo';
import { MongoReviewsRepository } from '../modules/reviews/reviews.mongo';
import { MongoSeoStore } from '../modules/seo/seo.mongo';
import { MongoSettingsRepository } from '../modules/settings/settings.mongo';
import { geminiClient } from '../modules/writer';
import { MongoJobsRepository } from '../modules/writer/jobs.mongo';

const env = loadEnv();
const logger = createLogger(env.NODE_ENV === 'production' ? 'info' : 'debug');

await connectMongo(env.MONGO_URL, env.NODE_ENV === 'production');

const contentConfig = readContentConfig(process.env, env.WEB_ORIGIN);
const writingJobs = new MongoJobsRepository();
// A restart cut off whatever was being written; say so instead of leaving it "running" for ever.
await writingJobs.failUnfinished('interrupted');

const app = buildApp({
  logger,
  adminToken: env.ADMIN_TOKEN,
  accounts: new MongoAccountsRepository(),
  audit: new MongoAuditStore(),
  webOrigin: env.WEB_ORIGIN,
  notes: new MongoNotesRepository(),
  listings: new MongoListingsRepository(),
  bookings: new MongoBookingsRepository(),
  tours: new MongoToursRepository(),
  attractions: new MongoAttractionsRepository(),
  leads: new MongoLeadsRepository(),
  measure: new MongoMeasureStore(),
  settings: new MongoSettingsRepository(),
  schedules: new MongoSchedulesRepository(),
  payments: new MongoPaymentsRepository(),
  reviews: new MongoReviewsRepository(),
  questions: new MongoQuestionsRepository(),
  // Payment keys are read from the environment here and nowhere else; none is ever logged or sent to the dashboard.
  paymentsConfig: readPaymentsConfig(process.env, {
    webOrigin: env.WEB_ORIGIN,
    apiPublicUrl: env.API_PUBLIC_URL ?? `http://localhost:${env.PORT}`,
  }),
  providerStatuses: providerStatuses(process.env),
  articles: new MongoArticlesRepository(),
  packages: new MongoPackagesRepository(),
  redirects: new MongoRedirectsRepository(),
  media: new MongoMediaRepository(),
  mediaStore: new DiskMediaStore(contentConfig.mediaDir),
  seo: new MongoSeoStore(),
  writingJobs,
  publishing: new MongoPublishingStore(),
  contentConfig,
  ai: contentConfig.geminiKey
    ? geminiClient({
        apiKey: contentConfig.geminiKey,
        models: contentConfig.geminiModels,
        fetch: (url, init) => fetch(url, init),
      })
    : null,
  assistantModel: null,
});

const server = app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'API listening'));

// Finish in-flight requests, then let go of the database, so a deploy never cuts a request in half.
const shutdown = (signal: string): void => {
  logger.info({ signal }, 'Shutting down');
  server.close(() => {
    void disconnectMongo().finally(() => process.exit(0));
  });
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
