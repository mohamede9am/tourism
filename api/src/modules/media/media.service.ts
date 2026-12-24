import { randomBytes } from 'node:crypto';
import sharp from 'sharp';
import { HttpError, notFound } from '../../infra/http';
import {
  MEDIA_WIDTHS,
  fileName,
  type MediaDetails,
  type MediaItem,
  type MediaRepository,
  type MediaStore,
} from './media.types';

export interface MediaDeps {
  readonly media: MediaRepository;
  readonly store: MediaStore;
}

const FORMATS = new Set(['jpeg', 'png', 'webp', 'heif', 'avif']);
/** A photo narrower than this looks soft across a phone. */
const MIN_WIDTH = 900;
/** 50 megapixels: more than any camera needs here, and less than a file made to exhaust the server. */
const PIXEL_LIMIT = 50_000_000;

const badPhoto = (code: string, message: string): HttpError => new HttpError(422, code, message);

/** Reads what the file really is, whatever its name says, and turns it upright. */
const open = async (data: Buffer): Promise<{ upright: Buffer; width: number; height: number }> => {
  try {
    const image = sharp(data, { limitInputPixels: PIXEL_LIMIT, failOn: 'error' });
    const { format } = await image.metadata();
    if (!format || !FORMATS.has(format)) throw badPhoto('photo_format', 'Use a JPEG, PNG, WebP or AVIF photo');
    const { data: upright, info } = await image.rotate().webp({ quality: 92 }).toBuffer({ resolveWithObject: true });
    return { upright, width: info.width, height: info.height };
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw badPhoto('photo_unreadable', 'This file could not be read as a photo');
  }
};

/**
 * Stores a photo at the site's four widths as WebP. Converting drops the camera's hidden data, the place the photo
 * was taken included. A photo is never enlarged: a width above its own is stored at its own size.
 */
export const addPhoto = async (deps: MediaDeps, data: Buffer, details: MediaDetails): Promise<MediaItem> => {
  const { upright, width, height } = await open(data);
  if (width < MIN_WIDTH) throw badPhoto('photo_small', `Use a photo at least ${MIN_WIDTH} pixels wide`);
  const file = randomBytes(8).toString('hex');
  for (const size of MEDIA_WIDTHS) {
    const resized = await sharp(upright)
      .resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toBuffer();
    await deps.store.write(fileName(file, size), resized);
  }
  return deps.media.create({ ...details, file, width, height });
};

export const removePhoto = async (deps: MediaDeps, id: string): Promise<void> => {
  const item = await deps.media.findById(id);
  if (!item) throw notFound('Photo');
  await deps.media.remove(id);
  await Promise.all(MEDIA_WIDTHS.map((size) => deps.store.remove(fileName(item.file, size))));
};
