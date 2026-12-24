import { describe, expect, it } from 'vitest';
import { leadPhoto, photosOf, sitePhoto } from '../lib/content/images';
import { LEAD_FILES } from '../lib/content/images-leads';
import { listArticles, listAttractions } from '../lib/content/repository';

const repeated = (pages: readonly string[]): string[] => {
  const seen = new Map<string, string>();
  return pages.flatMap((page) => {
    const file = leadPhoto(page)?.file;
    if (!file) return [];
    const other = seen.get(file);
    seen.set(file, page);
    return other ? [`${page} and ${other}`] : [];
  });
};

describe('covers', () => {
  const articles = (['guide', 'history'] as const).flatMap((kind) => listArticles('en', kind));

  it('names only photos the site has', () => {
    expect(Object.values(LEAD_FILES).filter((file) => !sitePhoto(file))).toEqual([]);
  });
  it('gives every article a photo of its own, unlike any other article’s', () => {
    const pages = articles.map(({ id }) => `article:${id}`);
    expect(pages.filter((page) => !leadPhoto(page))).toEqual([]);
    expect(repeated(pages)).toEqual([]);
  });
  it('never leads two places with the same photo', () => {
    expect(repeated(listAttractions('en').map(({ id }) => id))).toEqual([]);
  });
  it('keeps a place’s other photos after its lead, each once', () => {
    const files = photosOf('great-pyramid').map(({ file }) => file);
    expect(files[0]).toBe(LEAD_FILES['great-pyramid']);
    expect(new Set(files).size).toBe(files.length);
  });
});
