import type { Stores } from '../app';
import { MemoryAccountsRepository } from '../modules/accounts';
import { MemoryAuditStore } from '../modules/audit';
import { MemorySchedulesRepository } from '../modules/availability';
import { MemoryBookingsRepository } from '../modules/bookings';
import { MemoryAttractionsRepository, MemoryPackagesRepository, MemoryToursRepository } from '../modules/catalog';
import { MemoryChannelsStore } from '../modules/channels';
import { MemoryArticlesRepository } from '../modules/content';
import { MemoryCouponsRepository } from '../modules/coupons';
import { MemoryListingsRepository } from '../modules/integrations';
import { MemoryLeadsRepository } from '../modules/leads';
import { MemoryMeasureStore } from '../modules/measure';
import { MemoryMediaRepository } from '../modules/media';
import { MemoryMessagingRepository } from '../modules/messaging';
import { MemoryNotesRepository } from '../modules/notes';
import { MemoryPartnerRepository } from '../modules/partner';
import { MemoryPaymentsRepository } from '../modules/payments';
import { MemoryPublishingStore } from '../modules/publishing';
import { MemoryQuestionsRepository } from '../modules/questions';
import { MemoryRedirectsRepository } from '../modules/redirects';
import { MemoryReviewsRepository } from '../modules/reviews';
import { MemorySeoStore } from '../modules/seo';
import { MemorySettingsRepository } from '../modules/settings';
import { MemoryJobsRepository } from '../modules/writer';

/** Every store with nothing saved to disk, for tests and for previewing the dashboard. */
export const memoryStores = (): Stores => ({
  accounts: new MemoryAccountsRepository(),
  audit: new MemoryAuditStore(),
  messaging: new MemoryMessagingRepository(),
  notes: new MemoryNotesRepository(),
  listings: new MemoryListingsRepository(),
  channels: new MemoryChannelsStore(),
  bookings: new MemoryBookingsRepository(),
  tours: new MemoryToursRepository(),
  attractions: new MemoryAttractionsRepository(),
  leads: new MemoryLeadsRepository(),
  measure: new MemoryMeasureStore(),
  settings: new MemorySettingsRepository(),
  schedules: new MemorySchedulesRepository(),
  coupons: new MemoryCouponsRepository(),
  partner: new MemoryPartnerRepository(),
  payments: new MemoryPaymentsRepository(),
  reviews: new MemoryReviewsRepository(),
  questions: new MemoryQuestionsRepository(),
  articles: new MemoryArticlesRepository(),
  packages: new MemoryPackagesRepository(),
  redirects: new MemoryRedirectsRepository(),
  media: new MemoryMediaRepository(),
  seo: new MemorySeoStore(),
  writingJobs: new MemoryJobsRepository(),
  publishing: new MemoryPublishingStore(),
});
