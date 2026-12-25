import type { Logger } from 'pino';
import type { Channel } from '../integrations';
import type { CalendarDeps } from './calendar';
import type { ChannelsStore, NewChannelCall } from './channels.types';

export interface ChannelDeps extends CalendarDeps {
  readonly channels: ChannelsStore;
  readonly logger: Logger;
}

/** What the log keeps of a call beyond its name: codes and our own references, never a customer's details. */
export type CallFacts = Partial<Pick<NewChannelCall, 'code' | 'product' | 'reference'>>;

export interface CallName {
  readonly channel: Channel;
  readonly direction: NewChannelCall['direction'];
  readonly call: string;
}

/** Writes a call down. The platform is not kept waiting for it, and a lost line never fails a booking. */
export const writeDown = (deps: ChannelDeps, name: CallName, result: CallFacts & { ok: boolean; ms: number }): void => {
  deps.channels
    .log({ ...name, ...result, at: deps.now().toISOString() })
    .catch((error: unknown) => deps.logger.error({ err: error }, 'Channel call not written down'));
};
