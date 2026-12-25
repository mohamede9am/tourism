import express, { Router, type Express, type RequestHandler } from 'express';
import helmet from 'helmet';
import type { Logger } from 'pino';
import { contentAdminRoutes, contentPublicRoutes } from './content-app';
import { channelDeps, useChannels } from './channels-app';
import type { ContentConfig } from './infra/content-config';
import { henaClientOf } from './messaging-app';
import { errorMiddleware, HttpError } from './infra/http';
import { rateLimit } from './infra/rate-limit';
import { Accounts, authRouter, requireAccess, usersRouter, type AccountsRepository } from './modules/accounts';
import {
  assistantRouter,
  bookingsKnowledge,
  listingsKnowledge,
  notesKnowledge,
  type AssistantModel,
} from './modules/assistant';
import { auditRouter, recordChanges, type AuditStore } from './modules/audit';
import {
  availabilityRouter,
  publicAvailabilityRouter,
  type AvailabilityDeps,
  type SchedulesRepository,
} from './modules/availability';
import { bookingsRouter, type BookingsRepository } from './modules/bookings';
import {
  attractionsRouter,
  catalogRouter,
  publicCatalogRouter,
  type AttractionsRepository,
  type PackagesRepository,
  type ToursRepository,
} from './modules/catalog';
import { channelsRouter, type ChannelsConfig, type ChannelsStore, type ConnectionStatus } from './modules/channels';
import type { ArticlesRepository } from './modules/content';
import { couponsRouter, type CouponsRepository } from './modules/coupons';
import { integrationsRouter, type ListingsRepository } from './modules/integrations';
import { measureRouter, publicMeasureRouter, type MeasureStore } from './modules/measure';
import { leadsRouter, publicLeadsRouter, type LeadsRepository } from './modules/leads';
import {
  henaWebhookRouter,
  messagingRouter,
  type HenaConfig,
  type HenaFetch,
  type MessagingRepository,
  type MessagingStatus,
} from './modules/messaging';
import { publicQuestionsRouter, questionsRouter, type QuestionsRepository } from './modules/questions';
import type { MediaRepository, MediaStore } from './modules/media';
import type { PublishingStore } from './modules/publishing';
import type { RedirectsRepository } from './modules/redirects';
import type { FetchLike, SeoStore } from './modules/seo';
import type { AiClient, JobsRepository } from './modules/writer';
import { publicReviewsRouter, reviewsRouter, type ReviewsRepository } from './modules/reviews';
import { publicSettingsRouter, settingsRouter, type SettingsRepository } from './modules/settings';
import { notesRouter, type NotesRepository } from './modules/notes';
import { partnerRouter, type PartnerRepository } from './modules/partner';
import {
  findOwnBooking,
  paymentWebhooksRouter,
  paymentsRouter,
  publicCheckoutRouter,
  type CheckoutDeps,
  type PaymentsConfig,
  type PaymentsRepository,
  type ProviderHttpDeps,
  type ProviderStatus,
} from './modules/payments';

/** Where everything is kept: in memory for tests and previews, in MongoDB for real. Both pass the same tests. */
export interface Stores {
  readonly accounts: AccountsRepository;
  readonly audit: AuditStore;
  readonly notes: NotesRepository;
  readonly messaging: MessagingRepository;
  readonly listings: ListingsRepository;
  readonly channels: ChannelsStore;
  readonly bookings: BookingsRepository;
  readonly tours: ToursRepository;
  readonly attractions: AttractionsRepository;
  readonly leads: LeadsRepository;
  readonly measure: MeasureStore;
  readonly settings: SettingsRepository;
  readonly schedules: SchedulesRepository;
  readonly payments: PaymentsRepository;
  readonly coupons: CouponsRepository;
  readonly partner: PartnerRepository;
  readonly reviews: ReviewsRepository;
  readonly questions: QuestionsRepository;
  readonly articles: ArticlesRepository;
  readonly packages: PackagesRepository;
  readonly redirects: RedirectsRepository;
  readonly media: MediaRepository;
  readonly seo: SeoStore;
  readonly writingJobs: JobsRepository;
  readonly publishing: PublishingStore;
}

/** Everything the app needs from outside. Tests pass in-memory repositories; the entry point passes Mongo ones. */
export interface AppDeps extends Stores {
  readonly logger: Logger;
  /** The server's own key: for scripts, for making the first owner, and for letting a locked-out one back in. */
  readonly adminToken: string;
  readonly webOrigin: string;
  readonly mediaStore: MediaStore;
  readonly contentConfig: ContentConfig;
  /** The model that writes drafts. Null until a key is set. */
  readonly ai: AiClient | null;
  /** Replaced in tests, so no test ever calls Google or reads a real page. */
  readonly contentHttp?: FetchLike;
  readonly paymentsConfig: PaymentsConfig;
  /** What the dashboard shows about each payment provider: ready or not, and which settings are missing. */
  readonly providerStatuses: readonly ProviderStatus[];
  /** Replaced in tests, so no test ever calls a real payment provider. */
  readonly providerHttp?: ProviderHttpDeps;
  /** The booking platforms' keys, and which of them are still missing. */
  readonly channelsConfig: ChannelsConfig;
  readonly channelStatuses: readonly ConnectionStatus[];
  /** Hena's keys, or null until they are set; `messagingStatus` says which are missing. */
  readonly henaConfig: HenaConfig | null;
  readonly messagingStatus: MessagingStatus;
  /** Replaced in tests, so no test ever calls Hena. */
  readonly henaHttp?: HenaFetch;
  /** Replaced in tests, so time can be set by hand. */
  readonly now?: () => Date;
  readonly assistantModel: AssistantModel | null;
}

/** What the booking flow and the calendar need, built once from the app's own dependencies. */
const flows = (deps: AppDeps): { availability: AvailabilityDeps; checkout: CheckoutDeps } => {
  const now = deps.now ?? (() => new Date());
  const availability = { schedules: deps.schedules, bookings: deps.bookings, now };
  const checkout = {
    ...availability,
    tours: deps.tours,
    payments: deps.payments,
    coupons: deps.coupons,
    config: deps.paymentsConfig,
    http: deps.providerHttp ?? {},
    writesOnWhatsapp: async () => {
      const on = deps.henaConfig ? await deps.messaging.switches() : null;
      return Boolean(on?.booking_confirmed ?? on?.trip_reminder);
    },
    logger: deps.logger,
  };
  return { availability, checkout };
};

/** Looking at the calendar is cheap and frequent; starting a payment is neither. */
const BROWSE_LIMIT = { windowMs: 60 * 1000, max: 600 };
const CHECKOUT_LIMIT = { windowMs: 10 * 60 * 1000, max: 300 };

/** Everyone signs in through the web server's one address; each account has its own limit (`login-guard.ts`). */
const AUTH_LIMIT = { windowMs: 60 * 1000, max: 60 };

/** The web server forwards visitors' requests, so this allows a busy hour from one address, not one visitor's. */
const LEAD_LIMIT = { windowMs: 10 * 60 * 1000, max: 120 };

/** Every page view of every visitor arrives from the web server's one address. */
const EVENTS_LIMIT = { windowMs: 60 * 1000, max: 3000 };

const cors =
  (origin: string): RequestHandler =>
  (req, res, next) => {
    res.set({
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      Vary: 'Origin',
    });
    if (req.method === 'OPTIONS') res.status(204).end();
    else next();
  };

const adminRoutes = (deps: AppDeps, accounts: Accounts): Router => {
  const router = Router();
  router.use('/users', usersRouter(accounts, deps.accounts));
  router.use('/audit', auditRouter(deps.audit));
  router.use('/notes', notesRouter(deps.notes));
  router.use(
    '/messaging',
    messagingRouter({
      messaging: deps.messaging,
      status: deps.messagingStatus,
      hena: henaClientOf(deps),
      now: deps.now ?? (() => new Date()),
    }),
  );
  router.use('/integrations', integrationsRouter(deps.listings));
  router.use('/channels', channelsRouter({ ...channelDeps(deps), statuses: deps.channelStatuses }));
  router.use('/bookings', bookingsRouter(deps.bookings, deps.now ?? (() => new Date())));
  router.use('/coupons', couponsRouter(deps.coupons, deps.bookings));
  const now = deps.now ?? (() => new Date());
  router.use(
    '/partner',
    partnerRouter({ partner: deps.partner, bookings: deps.bookings, listings: deps.listings, now }),
  );
  router.use('/leads', leadsRouter(deps.leads));
  router.use('/measure', measureRouter(deps.measure));
  router.use('/settings', settingsRouter(deps.settings));
  router.use('/availability', availabilityRouter(flows(deps).availability));
  router.use('/payments', paymentsRouter(deps.payments, deps.providerStatuses));
  router.use('/reviews', reviewsRouter(deps.reviews));
  router.use('/questions', questionsRouter(deps.questions));
  router.use('/catalog/attractions', attractionsRouter(deps.attractions, deps.redirects));
  router.use('/catalog', catalogRouter(deps.tours, deps.redirects));
  router.use(
    '/assistant',
    assistantRouter({
      providers: [notesKnowledge(deps.notes), listingsKnowledge(deps.listings), bookingsKnowledge(deps.bookings)],
      model: deps.assistantModel,
    }),
  );
  return router;
};

const signInRoutes = (deps: AppDeps, accounts: Accounts): Router =>
  authRouter({
    accounts,
    serverKey: deps.adminToken,
    limiter: rateLimit(AUTH_LIMIT),
    onSetup: ({ email, id, name }) => {
      const at = (deps.now ?? (() => new Date()))().toISOString();
      const entry = {
        at,
        actorId: id,
        actorName: name,
        area: 'users',
        action: 'run',
        target: `setup ${email}`,
        fields: [],
      };
      deps.audit
        .add({ ...entry, action: 'run' })
        .catch((error: unknown) => deps.logger.error({ err: error }, 'Audit entry lost'));
    },
  });

/** The composition root: the only place that knows which modules exist and how they are wired. */
export const buildApp = (deps: AppDeps): Express => {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors(deps.webOrigin));
  const { availability, checkout } = flows(deps);
  // Before the JSON parser: a webhook's signature is checked on the body exactly as it arrived.
  const { messaging, henaConfig, logger } = deps;
  app.use('/api/webhooks/hena', henaWebhookRouter({ messaging, config: henaConfig, now: checkout.now, logger }));
  app.use('/api/webhooks', paymentWebhooksRouter(checkout));
  // Before the JSON parser too: articles and photos are larger than the limit every other route keeps.
  const accounts = new Accounts(deps.accounts, checkout.now);
  app.use(
    '/api/admin',
    requireAccess(accounts, deps.adminToken),
    recordChanges(deps.audit, checkout.now, deps.logger),
    contentAdminRoutes(deps),
  );
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  useChannels(app, deps);
  app.use('/api/auth', signInRoutes(deps, accounts));
  app.use('/api/public', contentPublicRoutes(deps));
  app.use('/api/public', publicCatalogRouter(deps.tours, deps.attractions));
  app.use('/api/public/settings', publicSettingsRouter(deps.settings));
  app.use('/api/public/leads', publicLeadsRouter(deps.leads, rateLimit(LEAD_LIMIT)));
  app.use('/api/public/events', publicMeasureRouter(deps.measure, rateLimit(EVENTS_LIMIT), checkout.now));
  app.use('/api/public/availability', publicAvailabilityRouter(availability, rateLimit(BROWSE_LIMIT)));
  app.use('/api/public', publicCheckoutRouter(checkout, rateLimit(CHECKOUT_LIMIT)));
  const ownBooking = (reference: string, token: string) => findOwnBooking(checkout, reference, token);
  app.use(
    '/api/public/reviews',
    publicReviewsRouter(
      { reviews: deps.reviews, findOwnBooking: ownBooking, now: checkout.now },
      rateLimit(CHECKOUT_LIMIT),
    ),
  );
  app.use('/api/public/questions', publicQuestionsRouter(deps.questions, rateLimit(LEAD_LIMIT)));
  // Already behind the guard above, which covers everything under this address.
  app.use('/api/admin', adminRoutes(deps, accounts));
  app.use((_req, _res, next) => next(new HttpError(404, 'not_found', 'No such route')));
  app.use(errorMiddleware(deps.logger));
  return app;
};
