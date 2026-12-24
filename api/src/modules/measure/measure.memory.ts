import { toPages, type EventInput, type MeasureQuery, type MeasureStore, type PageCounts } from './measure.types';

export class MemoryMeasureStore implements MeasureStore {
  private readonly rows = new Map<string, EventInput & { day: string; count: number }>();

  async add(input: EventInput, day: string): Promise<void> {
    const key = `${day} ${input.event} ${input.path}`;
    this.rows.set(key, { ...input, day, count: (this.rows.get(key)?.count ?? 0) + 1 });
  }

  async byPage({ from, to }: MeasureQuery): Promise<PageCounts[]> {
    return toPages([...this.rows.values()].filter((row) => row.day >= from && row.day <= to));
  }
}
