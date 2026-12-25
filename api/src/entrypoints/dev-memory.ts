import { buildApp } from '../app';
import { createLogger } from '../infra/logger';
import { readContentConfig } from '../infra/content-config';
import { runMessaging } from '../messaging-app';
import { runChannels } from '../channels-app';
import { connectionStatuses, readChannelsConfig } from '../modules/channels';
import { MemoryMediaStore } from '../modules/media';
import { messagingStatus, readHenaConfig } from '../modules/messaging';
import { providerStatuses, readPaymentsConfig } from '../modules/payments';
import { PREVIEW_ENV, previewProviderHttp } from './preview-payments';
import { memoryStores } from './stores.memory';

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

const stores = memoryStores();
const henaConfig = readHenaConfig(process.env);
runMessaging({ ...stores, henaConfig, webOrigin: process.env.WEB_ORIGIN ?? 'http://localhost:3000', logger });
const channelsConfig = readChannelsConfig(process.env);
runChannels({ ...stores, channelsConfig, logger });

buildApp({
  logger,
  adminToken,
  ...stores,
  henaConfig,
  channelsConfig,
  channelStatuses: connectionStatuses(process.env),
  messagingStatus: messagingStatus(process.env),
  mediaStore: new MemoryMediaStore(),
  contentConfig: readContentConfig(process.env, process.env.WEB_ORIGIN ?? 'http://localhost:3000'),
  ai: null,
  webOrigin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
  paymentsConfig: readPaymentsConfig(paymentEnv, {
    webOrigin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
    apiPublicUrl: process.env.API_PUBLIC_URL ?? `http://localhost:${port}`,
  }),
  providerStatuses: providerStatuses(paymentEnv),
  ...(preview ? { providerHttp: previewProviderHttp() } : {}),
  assistantModel: null,
}).listen(port, () => logger.info({ port }, 'Preview API listening (in-memory storage)'));
