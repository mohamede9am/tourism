/**
 * A photograph of a place. Every photo here may be used without naming its author or its source: it is either under
 * the Unsplash licence or in the public domain. A photo whose licence asks for credit (CC BY and the like) does not
 * belong in this file, because the pages print no credit. `alt` says what is in the picture and nothing the picture
 * does not show: each one was looked at before it was described.
 */
export interface Photo {
  /** Where the file comes from. Kept for our own records; it is not shown on the site. */
  readonly source: 'unsplash' | 'commons' | 'library';
  /** The Unsplash photo id (the part after `photo-`), the file's name on Wikimedia Commons, or in our library. */
  readonly file: string;
  readonly width: number;
  readonly height: number;
  /** Written in English and Arabic; another section shows the English until its own is written. */
  readonly alt: { readonly en: string; readonly ar: string };
}

type Size = readonly [width: number, height: number];

const from =
  (source: Photo['source']) =>
  (file: string, size: Size, ...[en, ar]: readonly [en: string, ar: string]): Photo => ({
    source,
    file,
    width: size[0],
    height: size[1],
    alt: { en, ar },
  });

export const unsplash = from('unsplash');
/** Public-domain files only. */
export const commons = from('commons');
