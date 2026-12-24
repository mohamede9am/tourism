import { z } from 'zod';
import type { Page, PageQuery } from '../../infra/pagination';

/** The widths every photo is stored at. The site asks for exactly these (`PHOTO_WIDTHS` in the web app). */
export const MEDIA_WIDTHS = [480, 768, 1080, 1440] as const;
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

const words = z.string().trim().max(240);
/** What the photo shows, in both languages: a photo nobody described is not put on a page. */
const alt = z.object({ en: words.min(3), ar: words.min(3) });
const pageKey = z
  .string()
  .trim()
  .regex(/^(?:(?:article|tour):)?[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(100);

export const mediaDetails = z.object({
  alt,
  /** Pages it illustrates besides the articles that name it: a place's id, or `tour:` and a tour's id. */
  pages: z.array(pageKey).max(20).default([]),
  /** Where it came from and under which licence. For our own records; it is never printed on the site. */
  origin: words.default(''),
});
export type MediaDetails = z.infer<typeof mediaDetails>;
export const mediaPatch = mediaDetails.partial();
export type MediaPatch = z.infer<typeof mediaPatch>;

export interface MediaItem extends MediaDetails {
  readonly id: string;
  /** The stem of its files: `<file>-<width>.webp`. Random, so two uploads never share a name. */
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly createdAt: string;
}

export type MediaRecord = Omit<MediaItem, 'id' | 'createdAt'>;

export interface MediaRepository {
  create(record: MediaRecord): Promise<MediaItem>;
  list(search: string | undefined, page: PageQuery): Promise<Page<MediaItem>>;
  findById(id: string): Promise<MediaItem | null>;
  update(id: string, patch: MediaPatch): Promise<MediaItem | null>;
  remove(id: string): Promise<boolean>;
}

/** Where the files are kept. A disk today; an object store later is another class with these three functions. */
export interface MediaStore {
  write(name: string, data: Buffer): Promise<void>;
  read(name: string): Promise<Buffer | null>;
  remove(name: string): Promise<void>;
}

export const fileName = (file: string, width: number): string => `${file}-${width}.webp`;
export const isFileName = (name: string): boolean => /^[a-f0-9]{16}-(?:480|768|1080|1440)\.webp$/.test(name);
