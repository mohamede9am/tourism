import express, { Router, type RequestHandler } from 'express';
import { z } from 'zod';
import { HttpError, handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { addPhoto, removePhoto, type MediaDeps } from './media.service';
import { MAX_UPLOAD_BYTES, mediaDetails, mediaPatch } from './media.types';

const listQuery = pageQuery.extend({ search: z.string().trim().min(1).max(100).optional() });

/** The photo is the body itself; its description travels in the address. */
const uploadQuery = z
  .object({
    altEn: z.string(),
    altAr: z.string(),
    pages: z.string().default(''),
    origin: z.string().default(''),
  })
  .transform(({ altEn, altAr, pages, origin }) => ({
    alt: { en: altEn, ar: altAr },
    pages: pages.split(',').filter(Boolean),
    origin,
  }))
  .pipe(mediaDetails);

const photoBody: RequestHandler = express.raw({ type: 'image/*', limit: MAX_UPLOAD_BYTES });

const sendFile = ({ store }: MediaDeps): RequestHandler =>
  handle(async (req, res) => {
    const data = await store.read(String(req.params.name));
    if (!data) throw notFound('Photo');
    // The name is random and its content never changes.
    res.set('Cache-Control', 'private, max-age=31536000, immutable').type('image/webp').send(data);
  });

export const mediaRouter = (deps: MediaDeps): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const { search, ...page } = parse(listQuery, req.query);
      res.json(await deps.media.list(search, page));
    }),
  );
  router.get('/files/:name', sendFile(deps));
  router.post(
    '/',
    photoBody,
    handle(async (req, res) => {
      const details = parse(uploadQuery, req.query);
      if (!Buffer.isBuffer(req.body) || req.body.length === 0)
        throw new HttpError(400, 'photo_missing', 'Send the photo as the request body');
      res.status(201).json(await addPhoto(deps, req.body, details));
    }),
  );
  router.patch(
    '/:id',
    handle(async (req, res) => {
      const item = await deps.media.update(String(req.params.id), parse(mediaPatch, req.body));
      if (!item) throw notFound('Photo');
      res.json(item);
    }),
  );
  router.delete(
    '/:id',
    handle(async (req, res) => {
      await removePhoto(deps, String(req.params.id));
      res.status(204).end();
    }),
  );
  return router;
};

/** The library for the site's build: what each photo shows and where to copy its files from. */
export const publicMediaRouter = (deps: MediaDeps): Router => {
  const router = Router();
  router.get(
    '/',
    handle(async (req, res) => {
      const found = await deps.media.list(undefined, parse(pageQuery, req.query));
      const items = found.items.map(({ id, alt, pages, file, width, height }) => ({
        id,
        alt,
        pages,
        file,
        width,
        height,
      }));
      res.json({ ...found, items });
    }),
  );
  router.get('/files/:name', sendFile(deps));
  return router;
};
