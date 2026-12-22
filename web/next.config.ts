import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@siyaha/seo-core'],
  poweredByHeader: false,
  trailingSlash: false,
  // Section choice happens in middleware; Next must not add its own slash or locale redirects.
  skipTrailingSlashRedirect: false,
};

export default config;
