import type { SettingsRepository, SiteSettings, StoredSettings } from './settings.types';

export class MemorySettingsRepository implements SettingsRepository {
  private stored: StoredSettings | null = null;

  async get(): Promise<StoredSettings | null> {
    return this.stored;
  }

  async save(settings: SiteSettings): Promise<StoredSettings> {
    this.stored = { ...settings, updatedAt: new Date().toISOString() };
    return this.stored;
  }
}
