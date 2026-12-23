import type { Logger } from 'pino';
import { HttpError } from './http';

export interface TaskState {
  readonly running: boolean;
  readonly startedAt: string | null;
  readonly finishedAt: string | null;
  /** The code of the last failure, for the dashboard to word; null when the last run went well. */
  readonly error: string | null;
}

const IDLE: TaskState = { running: false, startedAt: null, finishedAt: null, error: null };

/**
 * Long work started from the dashboard, one run of each kind at a time. The request that starts it answers at once
 * and the screen asks how it is going. The state lives in this process; the results are saved by the work itself.
 */
export class TaskRunner {
  private readonly states = new Map<string, TaskState>();

  constructor(private readonly logger: Logger) {}

  state(name: string): TaskState {
    return this.states.get(name) ?? IDLE;
  }

  start(name: string, work: () => Promise<void>): TaskState {
    if (this.state(name).running) throw new HttpError(409, 'already_running', 'This is already running');
    const startedAt = new Date().toISOString();
    const finish = (error: string | null) =>
      this.states.set(name, { running: false, startedAt, finishedAt: new Date().toISOString(), error });
    this.states.set(name, { running: true, startedAt, finishedAt: null, error: null });
    work().then(
      () => finish(null),
      (error: unknown) => {
        if (!(error instanceof HttpError)) this.logger.error({ err: error, task: name }, 'Background task failed');
        finish(error instanceof HttpError ? error.code : 'failed');
      },
    );
    return this.state(name);
  }
}
