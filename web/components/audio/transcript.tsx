import { audioCopy } from '@/lib/audio/copy';
import { chapterStart, clock } from '@/lib/audio/clock';
import type { AudioView } from '@/lib/audio/repository';
import { PlayIcon } from './icons';
import { TEXT_ID } from './stop-opening';

/** Everything the voice says, as ordinary text. The player marks the sentence it is at. */
export function Transcript({ section, stop }: { section: string; stop: AudioView }) {
  const copy = audioCopy(section);
  return (
    <section>
      <h2 className="text-2xl font-semibold">{copy.chapters}</h2>
      <ol id={TEXT_ID} className="audio-text">
        {stop.text.chapters.map((chapter, index) => {
          const start = chapterStart(stop.recording, index);
          return (
            <li key={chapter.title}>
              <div className="audio-text-head">
                <h3>{chapter.title}</h3>
                <button type="button" data-seek={start} aria-label={`${copy.from}: ${chapter.title}`}>
                  <PlayIcon playing={false} />
                  <span dir="ltr">{clock(start)}</span>
                </button>
              </div>
              <p>
                {chapter.lines.map((line, at) => (
                  <span key={line.text} data-line={`${index}.${at}`}>
                    {line.text}{' '}
                  </span>
                ))}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
