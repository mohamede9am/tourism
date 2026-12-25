import { timingSafeEqual } from 'node:crypto';
import type { Channel } from '../integrations';

type Env = Readonly<Record<string, string | undefined>>;

interface Pair {
  readonly user: string;
  readonly password: string;
}

/** The platforms' keys, read from the server's environment and nowhere else. */
export interface ChannelsConfig {
  /** What GetYourGuide signs in to us with. */
  readonly gygInbound: Pair | null;
  /** What we sign in to GetYourGuide with, to tell it that a day changed. */
  readonly gygOutbound: Pair | null;
  /** One key for each platform, or for the booking system that speaks for it, over the open OCTO standard. */
  readonly octo: readonly { readonly channel: Channel; readonly key: string }[];
}

/** How a platform reaches our calendar: by its own interface, or over OCTO. */
export type Way = 'direct' | 'octo';

export interface ConnectionStatus {
  readonly channel: Channel;
  readonly way: Way;
  readonly ready: boolean;
  /** The names of the settings still missing. Names only, never values. */
  readonly missing: readonly string[];
}

const GYG_NAMES = ['GYG_INBOUND_USER', 'GYG_INBOUND_PASSWORD', 'GYG_OUTBOUND_USER', 'GYG_OUTBOUND_PASSWORD'] as const;
const OCTO_NAMES: readonly (readonly [Channel, string])[] = [
  ['viator', 'OCTO_KEY_VIATOR'],
  ['booking', 'OCTO_KEY_BOOKING'],
  ['expedia', 'OCTO_KEY_EXPEDIA'],
];
/** Anything shorter can be guessed. */
const MIN_KEY = 24;

const pairOf = (user: string | undefined, password: string | undefined): Pair | null =>
  user?.trim() && password?.trim() ? { user: user.trim(), password: password.trim() } : null;

const octoKey = (env: Env, name: string): string | null => {
  const key = env[name]?.trim() ?? '';
  return key.length >= MIN_KEY ? key : null;
};

export const readChannelsConfig = (env: Env): ChannelsConfig => ({
  gygInbound: pairOf(env['GYG_INBOUND_USER'], env['GYG_INBOUND_PASSWORD']),
  gygOutbound: pairOf(env['GYG_OUTBOUND_USER'], env['GYG_OUTBOUND_PASSWORD']),
  octo: OCTO_NAMES.flatMap(([channel, name]) => {
    const key = octoKey(env, name);
    return key ? [{ channel, key }] : [];
  }),
});

export const connectionStatuses = (env: Env): readonly ConnectionStatus[] => {
  const gyg = GYG_NAMES.filter((name) => !env[name]?.trim());
  return [
    { channel: 'getyourguide', way: 'direct', ready: gyg.length === 0, missing: gyg },
    ...OCTO_NAMES.map(([channel, name]): ConnectionStatus => {
      const ready = octoKey(env, name) !== null;
      return { channel, way: 'octo', ready, missing: ready ? [] : [name] };
    }),
  ];
};

/** Compares two secrets without telling, by how long it takes, how much of a guess was right. */
export const sameSecret = (given: string, wanted: string): boolean => {
  const [one, other] = [Buffer.from(given), Buffer.from(wanted)];
  return one.length === other.length && timingSafeEqual(one, other);
};
