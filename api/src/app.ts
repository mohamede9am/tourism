import express, { Router, type Express, type RequestHandler } from 'express';
import helmet from 'helmet';
import type { Logger } from 'pino';
import { errorMiddleware, HttpError, requireAdmin } from './infra/http';
import { rateLimit } from './infra/rate-limit';
import {
  assistantRouter,
  bookingsKnowledge,
  listingsKnowledge,
  notesKnowledge,
  type AssistantModel,
} from './modules/assistant';
import { bookingsRouter, type BookingsRepository } from './modules/bookings';
import {
  attractionsRouter,
  catalogRouter,
  publicCatalogRouter,
  type AttractionsRepository,
  type ToursRepository,
} from './modules/catalog';
import { integrationsRouter, type ListingsRepository } from './modules/integrations';
import { leadsRouter, publicLeadsRouter, type LeadsRepository } from './modules/leads';
import { publicSettingsRouter, settingsRouter, type SettingsRepository } from './modules/settings';
import { notesRouter, type NotesRepository } from './modules/notes';

/** Everything the app needs from outside. Tests pass in-memory repositories; the entry point passes Mongo ones. */
export interface AppDeps {
  readonly logger: Logger;
  readonly adminToken: string;
  readonly webOrigin: string;
  readonly notes: NotesRepository;
  readonly listings: ListingsRepository;
  readonly bookings: BookingsRepository;
  readonly tours: ToursRepository;
  readonly attractions: AttractionsRepository;
  readonly leads: LeadsRepository;
  readonly settings: SettingsRepository;
  readonly assistantModel: AssistantModel | null;
}

/** The web server forwards visitors' requests, so this allows a busy hour from one address, not one visitor's. */
const LEAD_LIMIT = { windowMs: 10 * 60 * 1000, max: 120 };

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

const adminRoutes = (deps: AppDeps): Router => {
  const router = Router();
  router.use(requireAdmin(deps.adminToken));
  router.use('/notes', notesRouter(deps.notes));
  router.use('/integrations', integrationsRouter(deps.listings));
  router.use('/bookings', bookingsRouter(deps.bookings));
  router.use('/leads', leadsRouter(deps.leads));
  router.use('/settings', settingsRouter(deps.settings));
  router.use('/catalog/attractions', attractionsRouter(deps.attractions));
  router.use('/catalog', catalogRouter(deps.tours));
  router.use(
    '/assistant',
    assistantRouter({
      providers: [notesKnowledge(deps.notes), listingsKnowledge(deps.listings), bookingsKnowledge(deps.bookings)],
      model: deps.assistantModel,
    }),
  );
  return router;
};

/** The composition root: the only place that knows which modules exist and how they are wired. */
export const buildApp = (deps: AppDeps): Express => {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors(deps.webOrigin));
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  app.use('/api/public', publicCatalogRouter(deps.tours, deps.attractions));
  app.use('/api/public/settings', publicSettingsRouter(deps.settings));
  app.use('/api/public/leads', publicLeadsRouter(deps.leads, rateLimit(LEAD_LIMIT)));
  app.use('/api/admin', adminRoutes(deps));
  app.use((_req, _res, next) => next(new HttpError(404, 'not_found', 'No such route')));
  app.use(errorMiddleware(deps.logger));
  return app;
};
