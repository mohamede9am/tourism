import type { SeoDocuments, SeoKey, SeoStore } from './seo.types';

export class MemorySeoStore implements SeoStore {
  private readonly documents = new Map<SeoKey, unknown>();

  async read<K extends SeoKey>(key: K): Promise<SeoDocuments[K] | null> {
    return (this.documents.get(key) as SeoDocuments[K] | undefined) ?? null;
  }

  async write<K extends SeoKey>(key: K, value: SeoDocuments[K]): Promise<void> {
    this.documents.set(key, value);
  }

  async clear(key: SeoKey): Promise<void> {
    this.documents.delete(key);
  }
}
