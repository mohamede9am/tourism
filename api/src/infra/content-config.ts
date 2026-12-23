import type { SeoConfig } from '../modules/seo';

export interface ContentConfig {
  readonly seo: SeoConfig;
  readonly geminiKey: string;
  readonly geminiModels: readonly string[];
  readonly monthlyBudgetCents: number;
  readonly deployHookUrl: string;
  readonly mediaDir: string;
}

const DEFAULT_MODELS = 'gemini-3.8-flash,gemini-3.5-flash-lite';
const DEFAULT_BUDGET_CENTS = 1000;

/**
 * Settings of the content tools, read from the server's environment and nowhere else. All are optional: a tool with
 * no key says so in the dashboard and the rest keeps working.
 */
export const readContentConfig = (source: NodeJS.ProcessEnv, siteUrl: string): ContentConfig => {
  const read = (name: string, fallback = ''): string => source[name]?.trim() || fallback;
  const hook = read('DEPLOY_HOOK_URL');
  if (hook && !hook.startsWith('https://') && !/^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(hook))
    throw new Error('DEPLOY_HOOK_URL must use https');
  const budget = Number(read('AI_MONTHLY_BUDGET_CENTS', String(DEFAULT_BUDGET_CENTS)));
  if (!Number.isInteger(budget) || budget < 0) throw new Error('AI_MONTHLY_BUDGET_CENTS must be a whole number');
  return {
    seo: {
      siteUrl: siteUrl.replace(/\/+$/, ''),
      property: read('SEARCH_CONSOLE_PROPERTY'),
      clientId: read('GOOGLE_OAUTH_CLIENT_ID'),
      clientSecret: read('GOOGLE_OAUTH_CLIENT_SECRET'),
      serviceAccountJson: read('GOOGLE_SERVICE_ACCOUNT_JSON'),
      secretsKey: read('SECRETS_KEY'),
      indexNowKey: read('INDEXNOW_KEY'),
    },
    geminiKey: read('GEMINI_API_KEY'),
    geminiModels: read('GEMINI_MODELS', DEFAULT_MODELS)
      .split(',')
      .map((model) => model.trim())
      .filter(Boolean),
    monthlyBudgetCents: budget,
    deployHookUrl: hook,
    mediaDir: read('MEDIA_DIR', 'media'),
  };
};
