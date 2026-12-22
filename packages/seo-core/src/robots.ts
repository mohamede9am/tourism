export interface RobotsInput {
  readonly baseUrl: string;
  /** False on staging and previews: the whole site is closed. */
  readonly indexable: boolean;
}

/**
 * Only areas with nothing for search engines are blocked. Pages that carry a noindex tag stay crawlable on purpose:
 * a crawler can only see the tag if it may fetch the page. Booking status pages are the exception because their
 * address holds a customer's reference.
 */
export const DISALLOWED_PATHS = ['/dashboard', '/api/', '/*/booking/'] as const;

export const buildRobotsTxt = ({ baseUrl, indexable }: RobotsInput): string => {
  const base = baseUrl.replace(/\/+$/, '');
  if (!indexable) return ['User-agent: *', 'Disallow: /', ''].join('\n');
  return [
    'User-agent: *',
    'Allow: /',
    ...DISALLOWED_PATHS.map((path) => `Disallow: ${path}`),
    '',
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n');
};
