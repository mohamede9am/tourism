import { randomUUID } from 'node:crypto';
import { paginate, type Page, type PageQuery } from '../../infra/pagination';
import {
  ALL_OFF,
  GONE,
  type Kind,
  type Message,
  type MessageChange,
  type MessageStatus,
  type MessagingRepository,
  type Switches,
} from './messaging.types';

export class MemoryMessagingRepository implements MessagingRepository {
  private on: Switches = ALL_OFF;
  private readonly messages = new Map<string, Message>();

  async switches(): Promise<Switches> {
    return this.on;
  }

  async setSwitches(switches: Switches): Promise<Switches> {
    this.on = switches;
    return switches;
  }

  private about(bookingId: string, kind: Kind): Message | undefined {
    return [...this.messages.values()].find((item) => item.bookingId === bookingId && item.kind === kind);
  }

  async told(bookingId: string, kind: Kind): Promise<boolean> {
    const message = this.about(bookingId, kind);
    return message !== undefined && GONE.includes(message.status);
  }

  async add(message: Pick<Message, 'bookingId' | 'bookingReference' | 'kind'>, now: Date): Promise<boolean> {
    if (this.about(message.bookingId, message.kind)) return false;
    const at = now.toISOString();
    const id = randomUUID();
    this.messages.set(id, {
      ...message,
      id,
      status: 'waiting',
      attempts: 0,
      nextTryAt: at,
      createdAt: at,
      updatedAt: at,
    });
    return true;
  }

  async claim(now: Date, leaseMs: number): Promise<Message | null> {
    const due = [...this.messages.values()]
      .filter((item) => item.status === 'waiting' && item.nextTryAt <= now.toISOString())
      .sort((one, other) => one.nextTryAt.localeCompare(other.nextTryAt))[0];
    if (!due) return null;
    const taken = {
      ...due,
      attempts: due.attempts + 1,
      nextTryAt: new Date(now.getTime() + leaseMs).toISOString(),
    };
    this.messages.set(due.id, taken);
    return taken;
  }

  async change(id: string, from: readonly MessageStatus[], change: MessageChange): Promise<Message | null> {
    const current = this.messages.get(id);
    if (!current || !from.includes(current.status)) return null;
    const { error: _old, ...rest } = current;
    void _old;
    const next = { ...rest, ...change, updatedAt: new Date().toISOString() };
    this.messages.set(id, next);
    return next;
  }

  async list(page: PageQuery): Promise<Page<Message>> {
    return paginate([...this.messages.values()].reverse(), page);
  }
}
