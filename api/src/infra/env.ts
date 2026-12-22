import { z } from 'zod';

const WEAK_TOKENS = ['changeme', 'password', 'secret', 'admin', '12345678901234567890123456789012'];

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  MONGO_URL: z.string().url(),
  ADMIN_TOKEN: z
    .string()
    .min(32, 'ADMIN_TOKEN must be at least 32 characters')
    .refine((value) => !WEAK_TOKENS.includes(value.toLowerCase()), 'ADMIN_TOKEN is a known weak value'),
  WEB_ORIGIN: z.string().url().default('http://localhost:3000'),
  /** This API's own public address. Kashier is told to send its payment webhook here. */
  API_PUBLIC_URL: z.string().url().optional(),
});

export type Env = z.infer<typeof schema>;

/** Reads and checks the environment once at start. A missing or weak value stops the process with a clear list. */
export const loadEnv = (source: NodeJS.ProcessEnv = process.env): Env => {
  const parsed = schema.safeParse(source);
  if (parsed.success) return parsed.data;
  const problems = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');
  throw new Error(`Invalid environment: ${problems}`);
};
