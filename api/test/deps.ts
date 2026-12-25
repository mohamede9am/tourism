import mongoose from 'mongoose';
import pino from 'pino';
import type { AppDeps, Stores } from '../src/app';
import { memoryStores } from '../src/entrypoints/stores.memory';
import { mongoStores } from '../src/entrypoints/stores.mongo';
import { readContentConfig } from '../src/infra/content-config';
import { connectionStatuses, readChannelsConfig } from '../src/modules/channels';
import { MemoryMediaStore } from '../src/modules/media';
import { messagingStatus } from '../src/modules/messaging';
import { providerStatuses, readPaymentsConfig } from '../src/modules/payments';

export const TOKEN = 'test-token-that-is-long-enough-000000';
const SITE = 'http://localhost:3000';

/** With `TEST_MONGO_URL` set, every test runs on a real MongoDB instead (`mongo-setup.ts` empties it between tests). */
export const testStores = (): Stores => (process.env.TEST_MONGO_URL ? mongoStores() : memoryStores());

/** Forgets everything between two apps of one test. In memory a new app starts empty by itself. */
export const emptyMongo = async (): Promise<void> => {
  if (!process.env.TEST_MONGO_URL) return;
  await Promise.all(Object.values(mongoose.connection.collections).map((collection) => collection.deleteMany({})));
};

/** The whole app with no outside service. A test replaces only the parts it is about. */
export const testDeps = (overrides: Partial<AppDeps> = {}): AppDeps => ({
  logger: pino({ level: 'silent' }),
  adminToken: TOKEN,
  webOrigin: SITE,
  ...testStores(),
  mediaStore: new MemoryMediaStore(),
  contentConfig: readContentConfig({}, SITE),
  ai: null,
  paymentsConfig: readPaymentsConfig({}, { webOrigin: SITE, apiPublicUrl: 'http://localhost:5000' }),
  providerStatuses: providerStatuses({}),
  channelsConfig: readChannelsConfig({}),
  channelStatuses: connectionStatuses({}),
  henaConfig: null,
  messagingStatus: messagingStatus({}),
  assistantModel: null,
  ...overrides,
});
