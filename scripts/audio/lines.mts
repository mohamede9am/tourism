// Prints what each audio stop says, for `narrate.py` to record: one entry for each stop and language.
import process from 'node:process';
import { audioStops } from '../../web/lib/content/seed/audio';

const jobs = audioStops.flatMap(({ id, t }) =>
  Object.entries(t).map(([language, text]) => ({
    id,
    language,
    chapters: text.chapters.map(({ lines }) => lines.map((line) => line.say ?? line.text)),
  })),
);
process.stdout.write(JSON.stringify(jobs));
