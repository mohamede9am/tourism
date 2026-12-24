import type { Logger } from 'pino';
import type { Stores } from './app';
import {
  createHenaClient,
  startMessaging,
  type HenaClient,
  type HenaConfig,
  type HenaFetch,
  type MessagingDeps,
} from './modules/messaging';
import { bookingUrl } from './modules/payments';

interface Parts extends Pick<Stores, 'messaging' | 'bookings' | 'schedules'> {
  readonly henaConfig: HenaConfig | null;
  /** Replaced in tests, so no test ever calls Hena. */
  readonly henaHttp?: HenaFetch;
  readonly webOrigin: string;
  readonly logger: Logger;
  readonly now?: () => Date;
}

export const henaClientOf = ({ henaConfig, henaHttp }: Pick<Parts, 'henaConfig' | 'henaHttp'>): HenaClient | null =>
  henaConfig && createHenaClient(henaConfig, henaHttp);

/** What the messages that go by themselves need, or null while Hena is not set up. */
export const messagingDeps = (parts: Parts): MessagingDeps | null => {
  const hena = henaClientOf(parts);
  const { messaging, bookings, schedules, webOrigin, logger, now = () => new Date() } = parts;
  const linkTo: MessagingDeps['linkTo'] = (booking) => bookingUrl(webOrigin.replace(/\/+$/, ''), booking);
  return hena && { messaging, bookings, schedules, hena, linkTo, now, logger };
};

/** Starts the rounds of messages on a server that has Hena's keys. Answers how to stop them. */
export const runMessaging = (parts: Parts): (() => void) => {
  const deps = messagingDeps(parts);
  return deps ? startMessaging(deps) : () => undefined;
};
