import { buildApp } from '../app';
import { buildIndexes, connectMongo, disconnectMongo } from '../db/mongo';
import { runChannels } from '../channels-app';
import { readContentConfig } from '../infra/content-config';
import { loadEnv } from '../infra/env';
import { createLogger } from '../infra/logger';
import { runMessaging } from '../messaging-app';
import { connectionStatuses, readChannelsConfig } from '../modules/channels';
import { DiskMediaStore } from '../modules/media';
import { messagingStatus, readHenaConfig } from '../modules/messaging';
import { providerStatuses, readPaymentsConfig } from '../modules/payments';
import { geminiClient } from '../modules/writer';
import { mongoStores } from './stores.mongo';

const env = loadEnv();
const logger = createLogger(env.NODE_ENV === 'production' ? 'info' : 'debug');

await connectMongo(env.MONGO_URL);
logger.info({ collections: await buildIndexes() }, 'Database ready');

const contentConfig = readContentConfig(process.env, env.WEB_ORIGIN);
const stores = mongoStores();
// A restart cut off whatever was being written; say so instead of leaving it "running" for ever.
await stores.writingJobs.failUnfinished('interrupted');

const henaConfig = readHenaConfig(process.env);
const channelsConfig = readChannelsConfig(process.env);
const app = buildApp({
  logger,
  adminToken: env.ADMIN_TOKEN,
  ...stores,
  webOrigin: env.WEB_ORIGIN,
  // Payment keys are read from the environment here and nowhere else; none is ever logged or sent to the dashboard.
  paymentsConfig: readPaymentsConfig(process.env, {
    webOrigin: env.WEB_ORIGIN,
    apiPublicUrl: env.API_PUBLIC_URL ?? `http://localhost:${env.PORT}`,
  }),
  providerStatuses: providerStatuses(process.env),
  henaConfig,
  channelsConfig,
  channelStatuses: connectionStatuses(process.env),
  messagingStatus: messagingStatus(process.env),
  mediaStore: new DiskMediaStore(contentConfig.mediaDir),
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
const stopMessaging = runMessaging({ ...stores, henaConfig, webOrigin: env.WEB_ORIGIN, logger });
const stopChannels = runChannels({ ...stores, channelsConfig, logger });

// Finish in-flight requests, then let go of the database, so a deploy never cuts a request in half.
const shutdown = (signal: string): void => {
  logger.info({ signal }, 'Shutting down');
  stopMessaging();
  stopChannels();
  server.close(() => {
    void disconnectMongo().finally(() => process.exit(0));
  });
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
