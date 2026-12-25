import type { Channel } from '../types';

/** How a platform's connection stands. The API names what is missing and never shows a key. */
export interface Connection {
  readonly channel: Channel;
  readonly way: 'direct' | 'octo';
  readonly ready: boolean;
  readonly missing: readonly string[];
  /** How many of our listings sell from the calendar there. */
  readonly connected: number;
  readonly day: { readonly ok: number; readonly failed: number; readonly lastAt: string | null };
}

export interface ChannelCall {
  readonly id: string;
  readonly at: string;
  readonly channel: Channel;
  readonly direction: 'in' | 'out';
  readonly call: string;
  readonly ok: boolean;
  readonly code?: string;
  readonly product?: string;
  readonly reference?: string;
  readonly ms: number;
}

/** A day to close or open by hand on a platform that is not connected. */
export interface HandTask {
  readonly listingId: string;
  readonly channel: Channel;
  readonly title: string;
  readonly url?: string;
  readonly date: string;
  readonly action: 'close' | 'open';
}
