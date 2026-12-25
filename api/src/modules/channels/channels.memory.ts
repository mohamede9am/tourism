import { randomUUID } from 'node:crypto';
import type { Channel } from '../integrations';
import type { CallCount, ChannelCall, ChannelsStore, NewChannelCall, SentDays } from './channels.types';

export class MemoryChannelsStore implements ChannelsStore {
  private readonly calls: ChannelCall[] = [];
  private readonly told = new Map<string, SentDays>();
  private readonly closed = new Set<string>();

  async log(entry: NewChannelCall): Promise<void> {
    this.calls.unshift({ ...entry, id: randomUUID() });
  }

  async recent(limit: number): Promise<ChannelCall[]> {
    return this.calls.slice(0, limit);
  }

  async counts(since: Date): Promise<CallCount[]> {
    const found = new Map<Channel, CallCount>();
    for (const { channel, ok, at } of this.calls.filter((call) => call.at >= since.toISOString())) {
      const sum = found.get(channel) ?? { channel, ok: 0, failed: 0, lastAt: at };
      found.set(channel, { ...sum, ok: sum.ok + (ok ? 1 : 0), failed: sum.failed + (ok ? 0 : 1) });
    }
    return [...found.values()];
  }

  async sent(channel: Channel, product: string): Promise<SentDays> {
    return this.told.get(`${channel}|${product}`) ?? {};
  }

  async saveSent({ channel, product }: { channel: Channel; product: string }, days: SentDays): Promise<void> {
    this.told.set(`${channel}|${product}`, { ...days });
  }

  async closedByHand(): Promise<ReadonlySet<string>> {
    return new Set(this.closed);
  }

  async markClosed(listingId: string, date: string): Promise<void> {
    this.closed.add(`${listingId}|${date}`);
  }

  async unmarkClosed(listingId: string, date: string): Promise<void> {
    this.closed.delete(`${listingId}|${date}`);
  }
}
