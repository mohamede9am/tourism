import { HttpError } from '../../infra/http';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 8;
const MAX_EMAILS = 5000;

/**
 * Stops guessing at one account: after eight wrong tries it waits out the rest of a quarter of an hour. Counted by
 * email, because every request reaches the API from the web server's one address. Kept in memory, per process.
 */
export class LoginGuard {
  private readonly fails = new Map<string, { count: number; until: number }>();

  constructor(private readonly now: () => Date) {}

  check(email: string): void {
    const entry = this.fails.get(email);
    if (entry && entry.count >= MAX_FAILS && entry.until > this.now().getTime())
      throw new HttpError(429, 'too_many_tries', 'Too many wrong tries. Wait a few minutes');
  }

  failed(email: string): void {
    const time = this.now().getTime();
    for (const [key, entry] of this.fails) if (entry.until <= time) this.fails.delete(key);
    if (this.fails.size >= MAX_EMAILS) this.fails.clear();
    const count = (this.fails.get(email)?.count ?? 0) + 1;
    this.fails.set(email, { count, until: time + WINDOW_MS });
  }

  clear(email: string): void {
    this.fails.delete(email);
  }
}
