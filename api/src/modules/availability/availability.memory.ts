import type { ScheduleInput, SchedulesRepository, TourSchedule } from './availability.types';

export class MemorySchedulesRepository implements SchedulesRepository {
  private readonly schedules = new Map<string, TourSchedule>();

  async get(tourRef: string): Promise<TourSchedule | null> {
    return this.schedules.get(tourRef) ?? null;
  }

  async save(tourRef: string, input: ScheduleInput): Promise<TourSchedule> {
    const schedule: TourSchedule = { ...input, tourRef, updatedAt: new Date().toISOString() };
    this.schedules.set(tourRef, schedule);
    return schedule;
  }

  async list(): Promise<TourSchedule[]> {
    return [...this.schedules.values()].sort((a, b) => a.tourRef.localeCompare(b.tourRef));
  }
}
