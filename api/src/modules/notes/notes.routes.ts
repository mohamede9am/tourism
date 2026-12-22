import { Router } from 'express';
import { z } from 'zod';
import { handle, notFound, parse } from '../../infra/http';
import { pageQuery } from '../../infra/pagination';
import { NOTE_CATEGORIES, noteInput, notePatch, type NotesRepository } from './notes.types';

const listQuery = pageQuery.extend({
  category: z.enum(NOTE_CATEGORIES).optional(),
  tag: z.string().trim().min(1).max(40).optional(),
  search: z.string().trim().min(1).max(100).optional(),
});

/** The notebook: notes grouped by category, searchable, pinned ones first. */
export const notesRouter = (notes: NotesRepository): Router => {
  const router = Router();

  router.get('/categories', (_req, res) => {
    res.json({ categories: NOTE_CATEGORIES });
  });

  router.get(
    '/',
    handle(async (req, res) => {
      const { page, limit, ...filter } = parse(listQuery, req.query);
      res.json(await notes.list(filter, { page, limit }));
    }),
  );

  router.post(
    '/',
    handle(async (req, res) => {
      res.status(201).json(await notes.create(parse(noteInput, req.body)));
    }),
  );

  router.get(
    '/:id',
    handle(async (req, res) => {
      const note = await notes.findById(String(req.params.id));
      if (!note) throw notFound('Note');
      res.json(note);
    }),
  );

  router.patch(
    '/:id',
    handle(async (req, res) => {
      const note = await notes.update(String(req.params.id), parse(notePatch, req.body));
      if (!note) throw notFound('Note');
      res.json(note);
    }),
  );

  router.delete(
    '/:id',
    handle(async (req, res) => {
      if (!(await notes.remove(String(req.params.id)))) throw notFound('Note');
      res.status(204).end();
    }),
  );

  return router;
};
