import type { Stores } from '../app';
import { MongoAccountsRepository } from '../modules/accounts/accounts.mongo';
import { MongoAuditStore } from '../modules/audit/audit.mongo';
import { MongoSchedulesRepository } from '../modules/availability/availability.mongo';
import { MongoBookingsRepository } from '../modules/bookings/bookings.mongo';
import { MongoAttractionsRepository } from '../modules/catalog/attractions.mongo';
import { MongoToursRepository } from '../modules/catalog/catalog.mongo';
import { MongoPackagesRepository } from '../modules/catalog/packages.mongo';
import { MongoChannelsStore } from '../modules/channels/channels.mongo';
import { MongoArticlesRepository } from '../modules/content/article.mongo';
import { MongoCouponsRepository } from '../modules/coupons/coupons.mongo';
import { MongoListingsRepository } from '../modules/integrations/integrations.mongo';
import { MongoLeadsRepository } from '../modules/leads/leads.mongo';
import { MongoMeasureStore } from '../modules/measure/measure.mongo';
import { MongoMediaRepository } from '../modules/media/media.mongo';
import { MongoMessagingRepository } from '../modules/messaging/messaging.mongo';
import { MongoNotesRepository } from '../modules/notes/notes.mongo';
import { MongoPartnerRepository } from '../modules/partner/partner.mongo';
import { MongoPaymentsRepository } from '../modules/payments/payments.mongo';
import { MongoPublishingStore } from '../modules/publishing/publishing.mongo';
import { MongoQuestionsRepository } from '../modules/questions/questions.mongo';
import { MongoRedirectsRepository } from '../modules/redirects/redirects.mongo';
import { MongoReviewsRepository } from '../modules/reviews/reviews.mongo';
import { MongoSeoStore } from '../modules/seo/seo.mongo';
import { MongoSettingsRepository } from '../modules/settings/settings.mongo';
import { MongoJobsRepository } from '../modules/writer/jobs.mongo';

/** Every store on the real database. Importing this file also registers every collection and its indexes. */
export const mongoStores = (): Stores => ({
  accounts: new MongoAccountsRepository(),
  audit: new MongoAuditStore(),
  messaging: new MongoMessagingRepository(),
  notes: new MongoNotesRepository(),
  listings: new MongoListingsRepository(),
  channels: new MongoChannelsStore(),
  bookings: new MongoBookingsRepository(),
  tours: new MongoToursRepository(),
  attractions: new MongoAttractionsRepository(),
  leads: new MongoLeadsRepository(),
  measure: new MongoMeasureStore(),
  settings: new MongoSettingsRepository(),
  schedules: new MongoSchedulesRepository(),
  coupons: new MongoCouponsRepository(),
  partner: new MongoPartnerRepository(),
  payments: new MongoPaymentsRepository(),
  reviews: new MongoReviewsRepository(),
  questions: new MongoQuestionsRepository(),
  articles: new MongoArticlesRepository(),
  packages: new MongoPackagesRepository(),
  redirects: new MongoRedirectsRepository(),
  media: new MongoMediaRepository(),
  seo: new MongoSeoStore(),
  writingJobs: new MongoJobsRepository(),
  publishing: new MongoPublishingStore(),
});
