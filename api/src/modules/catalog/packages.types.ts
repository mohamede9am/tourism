import { isValidSlug } from '@siyaha/seo-core';
import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';
import { TOUR_SECTIONS, TOUR_STATUSES, type TourStatus } from './catalog.types';

/** Hotel levels a package is sold at. Mirrors `HotelTier` in the web app. */
export const HOTEL_TIERS = ['comfort', 'pyramidsView', 'deluxe', 'luxury'] as const;

const ref = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lower-case letters, digits and hyphens')
  .max(80);
const line = z.string().trim().min(1).max(300);

const packageText = z.object({
  slug: z.string().trim().refine(isValidSlug, 'Use lower-case letters, digits and hyphens'),
  title: z.string().trim().min(1).max(160),
  summary: z.string().trim().max(600).default(''),
  metaDescription: z.string().trim().max(160).optional(),
  /** One entry per day of the package, in order. */
  itinerary: z.array(z.object({ title: line, description: z.string().trim().max(1000).default('') })).max(30),
  included: z.array(line).max(20).default([]),
  excluded: z.array(line).max(20).default([]),
  faq: z
    .array(z.object({ question: line, answer: z.string().trim().min(1).max(1000) }))
    .max(20)
    .default([]),
});

const shape = z.object({
  ref,
  status: z.enum(TOUR_STATUSES).default('draft'),
  destinationId: ref.default('cairo'),
  days: z.number().int().min(1).max(30),
  nights: z.number().int().min(0).max(30),
  /** The tour run on each day, in day order; null for a day without one (arrival, departure, a free day). */
  dayTourIds: z.array(ref.nullable()).max(30),
  /** Lowest price per person in US cents. Left out until a real price exists. */
  tiers: z
    .array(
      z.object({ tier: z.enum(HOTEL_TIERS), fromPriceMinor: z.number().int().min(100).max(100_000_000).optional() }),
    )
    .min(1)
    .max(HOTEL_TIERS.length),
  texts: z.record(z.enum(TOUR_SECTIONS), packageText),
});
type Shape = z.infer<typeof shape>;

/** The parts have to agree: a four-day package names four days, in every language, and at most four nights. */
const problems = (value: Shape): { path: (string | number)[]; message: string }[] => {
  const tiers = value.tiers.map((item) => item.tier);
  return [
    ...(value.nights > value.days ? [{ path: ['nights'], message: 'More nights than days' }] : []),
    ...(value.dayTourIds.length === value.days
      ? []
      : [{ path: ['dayTourIds'], message: 'Give one entry for each day' }]),
    ...(new Set(tiers).size === tiers.length ? [] : [{ path: ['tiers'], message: 'A hotel level is listed twice' }]),
    ...(Object.keys(value.texts).length > 0
      ? []
      : [{ path: ['texts'], message: 'Write the package in at least one language' }]),
    ...Object.entries(value.texts)
      .filter(([, text]) => text.itinerary.length !== value.days)
      .map(([section]) => ({ path: ['texts', section, 'itinerary'], message: 'Describe every day once' })),
  ];
};

/** Saved as a whole: its days, tours and texts only make sense together. */
export const packageInput = shape.superRefine((value, context) => {
  for (const problem of problems(value)) context.addIssue({ code: 'custom', ...problem });
});
export type PackageInput = z.infer<typeof packageInput>;

export interface Package extends PackageInput {
  readonly id: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface PackageFilter {
  readonly status?: TourStatus | undefined;
  readonly search?: string | undefined;
}

export class PackageConflict extends Error {
  constructor(readonly field: 'ref' | 'slug') {
    super(`Another package already uses this ${field}`);
  }
}

export interface PackagesRepository {
  /** @throws PackageConflict */
  create(input: PackageInput): Promise<Package>;
  list(filter: PackageFilter, page: PageQuery): Promise<Page<Package>>;
  findById(id: string): Promise<Package | null>;
  /** Replaces everything but the reference. @throws PackageConflict */
  replace(id: string, input: PackageInput): Promise<Package | null>;
  remove(id: string): Promise<boolean>;
}

export type PublicPackage = Omit<Package, 'id' | 'status' | 'createdAt'>;

export const toPublicPackage = (item: Package): PublicPackage => ({
  ref: item.ref,
  destinationId: item.destinationId,
  days: item.days,
  nights: item.nights,
  dayTourIds: item.dayTourIds,
  tiers: item.tiers,
  texts: item.texts,
  updatedAt: item.updatedAt,
});

export const packageSlugKeys = (texts: PackageInput['texts']): string[] =>
  Object.entries(texts).map(([section, text]) => `${section}:${text.slug}`);
