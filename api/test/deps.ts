import pino from 'pino';
import type { AppDeps } from '../src/app';
import { memoryContent } from '../src/entrypoints/memory-content';
import { MemorySchedulesRepository } from '../src/modules/availability';
import { MemoryBookingsRepository } from '../src/modules/bookings';
import { MemoryAttractionsRepository, MemoryToursRepository } from '../src/modules/catalog';
import { MemoryListingsRepository } from '../src/modules/integrations';
import { MemoryLeadsRepository } from '../src/modules/leads';
import { MemoryMeasureStore } from '../src/modules/measure';
import { MemoryNotesRepository } from '../src/modules/notes';
import { MemoryPaymentsRepository, providerStatuses, readPaymentsConfig } from '../src/modules/payments';
import { MemoryQuestionsRepository } from '../src/modules/questions';
import { MemoryReviewsRepository } from '../src/modules/reviews';
import { MemorySettingsRepository } from '../src/modules/settings';

export const TOKEN = 'test-token-that-is-long-enough-000000';

/** The whole app with nothing saved to disk. A test replaces only the parts it is about. */
export const memoryDeps = (overrides: Partial<AppDeps> = {}): AppDeps => ({
  logger: pino({ level: 'silent' }),
  adminToken: TOKEN,
  webOrigin: 'http://localhost:3000',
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
  paymentsConfig: readPaymentsConfig({}, { webOrigin: 'http://localhost:3000', apiPublicUrl: 'http://localhost:5000' }),
  providerStatuses: providerStatuses({}),
  assistantModel: null,
  ...memoryContent('http://localhost:3000'),
  ...overrides,
});
