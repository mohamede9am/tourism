import { Router } from 'express';
import { handle, parse } from '../../infra/http';
import { DEFAULT_SETTINGS, siteSettings, type SettingsRepository } from './settings.types';

const current = async (settings: SettingsRepository) =>
  (await settings.get()) ?? { ...DEFAULT_SETTINGS, updatedAt: null };

/** The owner's side: read the settings and replace them as a whole. */
export const settingsRouter = (settings: SettingsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (_req, res) => {
      res.json(await current(settings));
    }),
  );
  router.put(
    '/',
    handle(async (req, res) => {
      res.json(await settings.save(parse(siteSettings, req.body)));
    }),
  );
  return router;
};

/** What the public site builds with. Nothing here is private: it is all shown on the site. */
export const publicSettingsRouter = (settings: SettingsRepository): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (_req, res) => {
      res.json(await current(settings));
    }),
  );
  return router;
};
