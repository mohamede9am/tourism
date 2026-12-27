import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@siyaha/seo-core'],
  poweredByHeader: false,
  trailingSlash: false,
  // Section choice happens in middleware; Next must not add its own slash or locale redirects.
  skipTrailingSlashRedirect: false,
  // A hosted photo's name holds its id and its width, so the file behind a name never changes: cache it for a year.
  headers: async () => [
    {
      source: '/images/places/:file*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
    {
      source: '/images/library/:file*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
    // A recording's address carries a mark of its content (`scripts/audio/narrate.py`).
    {
      source: '/audio/:file*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
    {
      source: '/fonts/:file*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
  ],
};

export default config;
