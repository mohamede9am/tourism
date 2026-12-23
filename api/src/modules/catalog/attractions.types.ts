import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';
import { TOUR_SECTIONS, TOUR_STATUSES, type TourStatus } from './catalog.types';

const ref = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lower-case letters, digits and hyphens')
  .max(80);

const attractionText = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[^\s/A-Z]+$/, 'A slug has no spaces, slashes or capitals'),
  name: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(160),
  summary: z.string().trim().max(600).default(''),
});

/** Where a description comes from. Shown on the page, so it must be a real web address. */
const source = z.object({
  label: z.string().trim().min(1).max(200),
  /** The source's name as an Arabic page shows it. */
  labelAr: z.string().trim().min(1).max(200).optional(),
  url: z
    .string()
    .url()
    .max(500)
    .refine((value) => value.startsWith('https://'), 'Use an https address'),
});

const fields = {
  ref,
  status: z.enum(TOUR_STATUSES).default('draft'),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  /** Themed maps the place appears on. */
  themeIds: z.array(ref).max(10).default([]),
  sources: z.array(source).max(10).default([]),
  texts: z.record(z.enum(TOUR_SECTIONS), attractionText),
};

type Shape = {
  latitude?: number | undefined;
  longitude?: number | undefined;
  texts?: Record<string, unknown> | undefined;
};

/** A point needs both numbers; half a coordinate would put the pin on the equator or the meridian. */
const pointIsWhole = (value: Shape): boolean => (value.latitude === undefined) === (value.longitude === undefined);
const POINT = { path: ['longitude'], message: 'Give both latitude and longitude, or neither' };
const TEXT = { path: ['texts'], message: 'Write the place in at least one section' };

export const attractionInput = z
  .object(fields)
  .refine(pointIsWhole, POINT)
  .refine((value) => Object.keys(value.texts).length > 0, TEXT);
export type AttractionInput = z.infer<typeof attractionInput>;

export const attractionPatch = z
  .object(fields)
  .omit({ ref: true })
  .partial()
  .refine(pointIsWhole, POINT)
  .refine((value) => value.texts === undefined || Object.keys(value.texts).length > 0, TEXT);
export type AttractionPatch = z.infer<typeof attractionPatch>;

export interface Attraction extends AttractionInput {
  readonly id: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface AttractionFilter {
  readonly status?: TourStatus | undefined;
  readonly search?: string | undefined;
}

export class AttractionConflict extends Error {
  constructor(readonly field: 'ref' | 'slug') {
    super(`Another place already uses this ${field}`);
  }
}

export interface AttractionsRepository {
  /** @throws AttractionConflict */
  create(input: AttractionInput): Promise<Attraction>;
  list(filter: AttractionFilter, page: PageQuery): Promise<Page<Attraction>>;
  findById(id: string): Promise<Attraction | null>;
  /** @throws AttractionConflict */
  update(id: string, patch: AttractionPatch): Promise<Attraction | null>;
  remove(id: string): Promise<boolean>;
}

/** What the public site may read: published places, without storage details. */
export type PublicAttraction = Omit<Attraction, 'id' | 'status' | 'createdAt'>;

export const toPublicAttraction = (place: Attraction): PublicAttraction => ({
  ref: place.ref,
  ...(place.latitude === undefined || place.longitude === undefined
    ? {}
    : { latitude: place.latitude, longitude: place.longitude }),
  themeIds: place.themeIds,
  sources: place.sources,
  texts: place.texts,
  updatedAt: place.updatedAt,
});

export const attractionSlugKeys = (texts: AttractionInput['texts']): string[] =>
  Object.entries(texts).map(([section, text]) => `${section}:${text.slug}`);
