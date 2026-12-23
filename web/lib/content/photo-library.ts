import generatedArticles from './generated/articles.json';
import library from './generated/library.json';
import type { Photo } from './photo-kit';

interface LibraryItem {
  readonly id: string;
  readonly file: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Photo['alt'];
  readonly pages: readonly string[];
}

const items = library as readonly LibraryItem[];
const asPhoto = ({ file, width, height, alt }: LibraryItem): Photo => ({
  source: 'library',
  file,
  width,
  height,
  alt,
});

/** Photos uploaded in the dashboard for a page: a place's id, or `tour:` and a tour's id. */
export const libraryPhotosOf = (key: string): readonly Photo[] =>
  items.filter((item) => item.pages.includes(key)).map(asPhoto);

const chosen = new Map(
  (generatedArticles.items as readonly { id: string; photos?: readonly string[] }[]).map((article) => [
    `article:${article.id}`,
    article.photos ?? [],
  ]),
);

/**
 * The photos an editor chose for an article, in their order. A photo removed from the library since is passed over.
 * `site` finds a photo that ships with the site by its file name.
 */
export const chosenPhotos = (key: string, site: (file: string) => Photo | undefined): readonly Photo[] =>
  (chosen.get(key) ?? []).flatMap((ref) => {
    const [kind, name] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)];
    const uploaded = kind === 'library' ? items.find((item) => item.id === name) : undefined;
    const photo = uploaded ? asPhoto(uploaded) : site(name);
    return photo ? [photo] : [];
  });
