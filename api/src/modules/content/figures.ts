import { z } from 'zod';

/**
 * The figures an article can carry. Mirrors `Infographic` in the web app's content types: a new figure type is one
 * entry here, one there and one drawing.
 */
const words = (max: number) => z.string().trim().min(1).max(max);
const amount = z.number().finite();
const place = z.number().int().min(0).max(40);

const list = <T extends z.ZodTypeAny>(item: T, min = 1) => z.array(item).min(min).max(40);

const map = z.object({
  type: z.literal('map'),
  title: words(160),
  caption: words(400).optional(),
  items: list(
    z.object({
      label: words(80),
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
      note: words(200).optional(),
    }),
    2,
  ),
  routes: z.array(z.object({ from: place, to: place, label: words(80).optional() })).max(40),
});

const table = z.object({
  type: z.literal('table'),
  title: words(160),
  /** The first column names the rows, so it may go without a heading; the others may not. */
  columns: list(z.string().trim().max(80), 2).refine((columns) => columns.slice(1).every(Boolean)),
  rows: list(z.array(z.string().trim().max(300))),
});

const measured = <T extends 'bars' | 'silhouettes'>(type: T) =>
  z.object({
    type: z.literal(type),
    title: words(160),
    unit: z.string().trim().max(30),
    items: list(z.object({ label: words(80), value: amount.min(0) })),
  });

const SHAPES = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('timeline'),
    title: words(160),
    items: list(z.object({ label: words(160), period: words(80), note: words(400).optional() })),
  }),
  measured('bars'),
  measured('silhouettes'),
  z.object({
    type: z.literal('stats'),
    title: words(160),
    items: list(z.object({ value: words(40), label: words(160) })),
  }),
  z.object({
    type: z.literal('steps'),
    title: words(160),
    items: list(z.object({ title: words(160), text: words(600) })),
  }),
  z.object({
    type: z.literal('week'),
    title: words(160),
    caption: words(400).optional(),
    items: z
      .array(z.object({ day: words(30), hours: words(60), late: z.boolean().optional(), note: words(200).optional() }))
      .length(7),
  }),
  z.object({
    type: z.literal('months'),
    title: words(160),
    unit: z.string().trim().max(30),
    caption: words(400).optional(),
    items: z.array(z.object({ label: words(30), low: amount, high: amount })).length(12),
  }),
  map,
  table,
]);

type Shape = z.infer<typeof SHAPES>;

/** What a shape alone cannot say: a route joins places that exist, and every table row fills its columns. */
const holdsTogether = (figure: Shape): boolean => {
  if (figure.type === 'map')
    return figure.routes.every(({ from, to }) => from !== to && Math.max(from, to) < figure.items.length);
  if (figure.type === 'table') return figure.rows.every((row) => row.length === figure.columns.length);
  return true;
};

export const figure = SHAPES.refine(holdsTogether, 'The figure’s rows or routes do not match its parts');
