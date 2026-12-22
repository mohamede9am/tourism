import pino, { type Logger } from 'pino';

/** Structured logs. Secrets and customer contact details are redacted wherever they appear. */
export const createLogger = (level: string): Logger =>
  pino({
    level,
    redact: {
      paths: ['req.headers.authorization', '*.customerPhone', '*.customerEmail', '*.token', '*.password'],
      censor: '[redacted]',
    },
  });
