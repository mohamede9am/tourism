import js from '@eslint/js';
import tseslint from 'typescript-eslint';

/**
 * The size and shape limits of the codebase (CLAUDE.md, rule 9). They are errors, not warnings: a file that grows
 * past them is split, it does not get an exception.
 */
const LIMITS = {
  'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
  'max-len': [
    'error',
    { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true, ignoreRegExpLiterals: true },
  ],
  'max-params': ['error', 3],
  'max-depth': ['error', 3],
  complexity: ['error', 10],
  'no-console': 'error',
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
};

// `../bookings/bookings.types` reaches into a sibling module; `../bookings` and `../../infra/http` do not.
const SIBLING_DEEP_IMPORT = '^\\.\\./[^./][^/]*/.+';

export default tseslint.config(
  {
    ignores: [
      'demo-out/**',
      '**/node_modules/**',
      '**/.next/**',
      '**/dist/**',
      '**/next-env.d.ts',
      '**/*.config.{mjs,ts}',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Runs in the browser beside the pages, as it is written.
    files: ['web/public/*.js'],
    languageOptions: {
      globals: Object.fromEntries(['self', 'caches', 'fetch', 'Response', 'URL', 'setTimeout'].map((n) => [n, false])),
    },
    rules: LIMITS,
  },
  {
    files: ['**/*.ts'],
    rules: { ...LIMITS, 'max-lines-per-function': ['error', { max: 50, skipBlankLines: true, skipComments: true }] },
  },
  {
    // A page component is mostly markup, so it gets more room than logic does.
    files: ['**/*.tsx'],
    rules: { ...LIMITS, 'max-lines-per-function': ['error', { max: 150, skipBlankLines: true, skipComments: true }] },
  },
  {
    // Only storage files talk to the database: services and routes depend on repository interfaces.
    files: ['api/src/**/*.ts'],
    ignores: ['api/src/**/*.mongo.ts', 'api/src/db/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { paths: [{ name: 'mongoose', message: 'Import mongoose only in *.mongo.ts files and api/src/db.' }] },
      ],
    },
  },
  {
    // A module is entered through its index.ts. The entry point is the one place that picks the Mongo storage.
    files: ['api/src/modules/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'mongoose', message: 'Import mongoose only in *.mongo.ts files and api/src/db.' }],
          patterns: [{ regex: SIBLING_DEEP_IMPORT, message: 'Import another module through its index.ts.' }],
        },
      ],
    },
  },
  {
    files: ['api/src/modules/**/*.mongo.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ regex: SIBLING_DEEP_IMPORT, message: 'Import another module through its index.ts.' }] },
      ],
    },
  },
  {
    // Content and test tables are data, not logic.
    files: ['**/seed.ts', '**/seed/*.ts', '**/i18n.ts', '**/*.test.ts'],
    rules: { 'max-lines': 'off', 'max-lines-per-function': 'off' },
  },
);
