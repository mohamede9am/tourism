import type { AppDeps } from '../app';
import { readContentConfig } from '../infra/content-config';
import { MemoryAccountsRepository } from '../modules/accounts';
import { MemoryAuditStore } from '../modules/audit';
import { MemoryPackagesRepository } from '../modules/catalog';
import { MemoryArticlesRepository } from '../modules/content';
import { MemoryMediaRepository, MemoryMediaStore } from '../modules/media';
import { MemoryPublishingStore } from '../modules/publishing';
import { MemoryRedirectsRepository } from '../modules/redirects';
import { MemorySeoStore } from '../modules/seo';
import { MemoryJobsRepository } from '../modules/writer';

type ContentDeps = Pick<
  AppDeps,
  | 'accounts'
  | 'audit'
  | 'articles'
  | 'packages'
  | 'redirects'
  | 'media'
  | 'mediaStore'
  | 'seo'
  | 'writingJobs'
  | 'publishing'
  | 'contentConfig'
  | 'ai'
>;

/** The accounts and the content tools with nothing saved to disk, for tests and for previewing the dashboard. */
export const memoryContent = (siteUrl: string, env: NodeJS.ProcessEnv = {}): ContentDeps => ({
  accounts: new MemoryAccountsRepository(),
  audit: new MemoryAuditStore(),
  articles: new MemoryArticlesRepository(),
  packages: new MemoryPackagesRepository(),
  redirects: new MemoryRedirectsRepository(),
  media: new MemoryMediaRepository(),
  mediaStore: new MemoryMediaStore(),
  seo: new MemorySeoStore(),
  writingJobs: new MemoryJobsRepository(),
  publishing: new MemoryPublishingStore(),
  contentConfig: readContentConfig(env, siteUrl),
  ai: null,
});
