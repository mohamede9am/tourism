import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/** The site sections a tour can be written in. Mirrors `SECTIONS` in @siyaha/seo-core. */
export const TOUR_SECTIONS = ['en', 'ar', 'de', 'ru', 'eg'] as const;
export type TourSection = (typeof TOUR_SECTIONS)[number];

export const TOUR_STATUSES = ['draft', 'published'] as const;
export type TourStatus = (typeof TOUR_STATUSES)[number];

export const STOP_KINDS = ['pickup', 'visit', 'meal', 'dropoff'] as const;

/** Lower-case letters, digits and hyphens. Used for the stable reference and for Latin slugs. */
const ref = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lower-case letters, digits and hyphens')
  .max(80);
/** A URL slug in any script: no spaces, slashes or upper case. The site's own rules check the rest. */
const slug = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[^\s/A-Z]+$/, 'A slug has no spaces, slashes or capitals');
const line = z.string().trim().min(1).max(300);

const stop = z.object({
  /** Local start time, HH:MM. */
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM')
    .optional(),
  minutes: z.number().int().min(1).max(600).optional(),
  kind: z.enum(STOP_KINDS).default('visit'),
  attractionId: ref.optional(),
  name: line,
  description: z.string().trim().max(600).default(''),
});

const tourText = z.object({
  slug,
  title: z.string().trim().min(1).max(160),
  summary: z.string().trim().max(600).default(''),
  /** The line under the title in search results. Without one, the summary is used. */
  metaDescription: z.string().trim().max(160).optional(),
  highlights: z.array(line).max(10).default([]),
  itinerary: z.array(stop).max(30).default([]),
  included: z.array(line).max(20).default([]),
  excluded: z.array(line).max(20).default([]),
  pickup: z.string().trim().max(300).default(''),
  faq: z
    .array(z.object({ question: line, answer: z.string().trim().min(1).max(1000) }))
    .max(20)
    .default([]),
});
export type TourText = z.infer<typeof tourText>;

/** Stops must run forward in time: a schedule that goes backwards is a typing mistake. */
const inOrder = (text: TourText): boolean => {
  const times = text.itinerary.flatMap((item) => (item.time ? [item.time] : []));
  return times.every((time, index) => index === 0 || time >= (times[index - 1] ?? ''));
};

const fields = {
  ref,
  status: z.enum(TOUR_STATUSES).default('draft'),
  /** The destination the tour belongs to. Cairo is the only one for now. */
  destinationId: ref.default('cairo'),
  durationHours: z.number().min(0.5).max(24).multipleOf(0.5),
  /** Two-letter language codes the guide is available in. */
  guideLanguages: z
    .array(z.string().regex(/^[a-z]{2}$/))
    .min(1)
    .max(12),
  /** Lowest price in US cents. Absent until a real price exists; there is no other currency. */
  fromPriceMinor: z.number().int().min(0).max(10_000_000).optional(),
  categoryIds: z.array(ref).max(10).default([]),
  attractionIds: z.array(ref).max(30).default([]),
  /** One entry per section the tour is written in. A section left out has no page. */
  texts: z.record(z.enum(TOUR_SECTIONS), tourText.refine(inOrder, 'Itinerary times must run in order')),
};

const hasText = (texts: Record<string, unknown>): boolean => Object.keys(texts).length > 0;

export const tourInput = z
  .object(fields)
  .refine((tour) => hasText(tour.texts), { path: ['texts'], message: 'Write the tour in at least one section' });
export type TourInput = z.infer<typeof tourInput>;

/** The reference never changes after creation: bookings and listings point at it. */
export const tourPatch = z
  .object(fields)
  .omit({ ref: true })
  .partial()
  /** Null takes the price off: the site asks the visitor to write instead of showing one. */
  .extend({ fromPriceMinor: fields.fromPriceMinor.nullable() })
  .refine((patch) => patch.texts === undefined || hasText(patch.texts), {
    path: ['texts'],
    message: 'Write the tour in at least one section',
  });
export type TourPatch = z.infer<typeof tourPatch>;

export interface Tour extends TourInput {
  readonly id: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface TourFilter {
  readonly status?: TourStatus | undefined;
  readonly search?: string | undefined;
}

/** Why a save was refused: another tour already uses this reference, or this slug in the same section. */
export class TourConflict extends Error {
  constructor(readonly field: 'ref' | 'slug') {
    super(`Another tour already uses this ${field}`);
  }
}

/** What the routes need from storage. Mongo and the in-memory store both implement it. */
export interface ToursRepository {
  /** @throws TourConflict */
  create(input: TourInput): Promise<Tour>;
  list(filter: TourFilter, page: PageQuery): Promise<Page<Tour>>;
  findById(id: string): Promise<Tour | null>;
  /** The tour visitors can see under this reference, or null when there is none or it is still a draft. */
  findPublishedByRef(ref: string): Promise<Tour | null>;
  /** @throws TourConflict */
  update(id: string, patch: TourPatch): Promise<Tour | null>;
  remove(id: string): Promise<boolean>;
}

/** What the public site may read: published tours, without storage details. */
export type PublicTour = Omit<Tour, 'id' | 'status' | 'createdAt'>;

export const toPublicTour = (tour: Tour): PublicTour => ({
  ref: tour.ref,
  destinationId: tour.destinationId,
  durationHours: tour.durationHours,
  guideLanguages: tour.guideLanguages,
  ...(tour.fromPriceMinor === undefined ? {} : { fromPriceMinor: tour.fromPriceMinor }),
  categoryIds: tour.categoryIds,
  attractionIds: tour.attractionIds,
  texts: tour.texts,
  updatedAt: tour.updatedAt,
});

/** Every slug a tour uses, as `section:slug`, for the uniqueness check. */
export const slugKeys = (texts: TourInput['texts']): string[] =>
  Object.entries(texts).map(([section, text]) => `${section}:${text.slug}`);
